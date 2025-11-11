// app/hooks/usePantry.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/services/supabase';
import { useAuthStore } from '@/store/authStore';

export interface PantryItem {
  id: string;
  group_id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string | null;
  expiry_date: string | null;
  barcode: string | null;
  image_url: string | null;
  nutritional_info: any;
  purchase_link: string | null;
  created_at: string;
  updated_at: string;
}

export const usePantry = (groupId?: string) => {
  const [items, setItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const user = useAuthStore((state) => state.user);

  const fetchItems = async () => {
    if (!groupId) return;
    
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('pantry_items')
        .select('*')
        .eq('group_id', groupId)
        .order('name', { ascending: true });

      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching pantry items:', err);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (item: Omit<PantryItem, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('pantry_items')
        .insert([item])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setItems((prev) => [...prev, data]);
      }
      return { data, error: null };
    } catch (err) {
      console.error('Error adding pantry item:', err);
      return { data: null, error: err };
    }
  };

  const updateItem = async (id: string, updates: Partial<PantryItem>) => {
    try {
      const { data, error } = await supabase
        .from('pantry_items')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setItems((prev) => prev.map((item) => (item.id === id ? data : item)));
      }
      return { data, error: null };
    } catch (err) {
      console.error('Error updating pantry item:', err);
      return { data: null, error: err };
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const { error } = await supabase.from('pantry_items').delete().eq('id', id);

      if (error) throw error;
      setItems((prev) => prev.filter((item) => item.id !== id));
      return { error: null };
    } catch (err) {
      console.error('Error deleting pantry item:', err);
      return { error: err };
    }
  };

  const getExpiringItems = (daysThreshold: number = 3) => {
    const now = new Date();
    const threshold = new Date(now.getTime() + daysThreshold * 24 * 60 * 60 * 1000);

    return items.filter((item) => {
      if (!item.expiry_date) return false;
      const expiryDate = new Date(item.expiry_date);
      return expiryDate >= now && expiryDate <= threshold;
    });
  };

  const getItemsByCategory = () => {
    return items.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {} as Record<string, PantryItem[]>);
  };

  useEffect(() => {
    if (groupId) {
      fetchItems();

      // Subscribe to real-time changes
      const channel = supabase
        .channel(`pantry_${groupId}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'pantry_items',
            filter: `group_id=eq.${groupId}`,
          },
          (payload) => {
            if (payload.eventType === 'INSERT') {
              setItems((prev) => [...prev, payload.new as PantryItem]);
            } else if (payload.eventType === 'UPDATE') {
              setItems((prev) =>
                prev.map((item) =>
                  item.id === payload.new.id ? (payload.new as PantryItem) : item
                )
              );
            } else if (payload.eventType === 'DELETE') {
              setItems((prev) => prev.filter((item) => item.id !== payload.old.id));
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [groupId]);

  return {
    items,
    loading,
    error,
    addItem,
    updateItem,
    deleteItem,
    getExpiringItems,
    getItemsByCategory,
    refetch: fetchItems,
  };
};
