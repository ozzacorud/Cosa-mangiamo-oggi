-- supabase/migrations/001_initial_schema.sql
-- Cosa Mangiamo Oggi - Initial Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES TABLE (extends auth.users)
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  dietary_preferences JSONB DEFAULT '[]'::jsonb,
  allergies JSONB DEFAULT '[]'::jsonb,
  health_goals JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- ============================================
-- FAMILY GROUPS
-- ============================================
CREATE TABLE family_groups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE family_groups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own groups"
  ON family_groups FOR SELECT
  USING (
    id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );

-- ============================================
-- GROUP MEMBERS (junction table)
-- ============================================
CREATE TABLE group_members (
  group_id UUID REFERENCES family_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('admin', 'member')) DEFAULT 'member',
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (group_id, user_id)
);

ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own group memberships"
  ON group_members FOR SELECT
  USING (user_id = auth.uid());

-- ============================================
-- PANTRY ITEMS
-- ============================================
CREATE TABLE pantry_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id UUID REFERENCES family_groups(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  quantity DECIMAL(10,2) DEFAULT 1,
  unit TEXT,
  expiry_date DATE,
  barcode TEXT,
  image_url TEXT,
  nutritional_info JSONB,
  purchase_link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_pantry_group ON pantry_items(group_id);
CREATE INDEX idx_pantry_expiry ON pantry_items(expiry_date);
CREATE INDEX idx_pantry_category ON pantry_items(category);

-- RLS
ALTER TABLE pantry_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view group pantry items"
  ON pantry_items FOR SELECT
  USING (
    group_id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert group pantry items"
  ON pantry_items FOR INSERT
  WITH CHECK (
    group_id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update group pantry items"
  ON pantry_items FOR UPDATE
  USING (
    group_id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete group pantry items"
  ON pantry_items FOR DELETE
  USING (
    group_id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );

-- ============================================
-- SHOPPING LISTS
-- ============================================
CREATE TABLE shopping_lists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id UUID REFERENCES family_groups(id) ON DELETE CASCADE,
  name TEXT DEFAULT 'Lista principale',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE shopping_lists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view group shopping lists"
  ON shopping_lists FOR SELECT
  USING (
    group_id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );

-- ============================================
-- SHOPPING ITEMS
-- ============================================
CREATE TABLE shopping_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  list_id UUID REFERENCES shopping_lists(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  quantity DECIMAL(10,2) DEFAULT 1,
  unit TEXT,
  is_checked BOOLEAN DEFAULT FALSE,
  priority INTEGER DEFAULT 0,
  suggested_by TEXT,
  notes TEXT,
  price_comparison JSONB,
  filters JSONB DEFAULT '[]'::jsonb,
  added_by UUID REFERENCES profiles(id),
  checked_by UUID REFERENCES profiles(id),
  checked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_shopping_list ON shopping_items(list_id);
CREATE INDEX idx_shopping_checked ON shopping_items(is_checked);

-- RLS
ALTER TABLE shopping_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view group shopping items"
  ON shopping_items FOR SELECT
  USING (
    list_id IN (
      SELECT id FROM shopping_lists WHERE group_id IN (
        SELECT group_id FROM group_members WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can insert group shopping items"
  ON shopping_items FOR INSERT
  WITH CHECK (
    list_id IN (
      SELECT id FROM shopping_lists WHERE group_id IN (
        SELECT group_id FROM group_members WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can update group shopping items"
  ON shopping_items FOR UPDATE
  USING (
    list_id IN (
      SELECT id FROM shopping_lists WHERE group_id IN (
        SELECT group_id FROM group_members WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can delete group shopping items"
  ON shopping_items FOR DELETE
  USING (
    list_id IN (
      SELECT id FROM shopping_lists WHERE group_id IN (
        SELECT group_id FROM group_members WHERE user_id = auth.uid()
      )
    )
  );

-- ============================================
-- RECIPES
-- ============================================
CREATE TABLE recipes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  prep_time INTEGER,
  cook_time INTEGER,
  servings INTEGER DEFAULT 4,
  difficulty TEXT CHECK (difficulty IN ('facile', 'media', 'difficile')),
  category TEXT,
  cuisine_type TEXT,
  ingredients JSONB NOT NULL,
  steps JSONB NOT NULL,
  nutritional_info JSONB,
  tags JSONB DEFAULT '[]'::jsonb,
  seasonal_months JSONB DEFAULT '[]'::jsonb,
  is_ai_generated BOOLEAN DEFAULT FALSE,
  is_public BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_recipes_category ON recipes(category);
CREATE INDEX idx_recipes_difficulty ON recipes(difficulty);
CREATE INDEX idx_recipes_public ON recipes(is_public);

-- RLS
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public recipes are viewable by everyone"
  ON recipes FOR SELECT
  USING (is_public = TRUE OR created_by = auth.uid());

CREATE POLICY "Users can insert own recipes"
  ON recipes FOR INSERT
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can update own recipes"
  ON recipes FOR UPDATE
  USING (created_by = auth.uid());

-- ============================================
-- USER RECIPES (favorites, ratings)
-- ============================================
CREATE TABLE user_recipes (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  is_favorite BOOLEAN DEFAULT FALSE,
  times_cooked INTEGER DEFAULT 0,
  last_cooked_at TIMESTAMPTZ,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  notes TEXT,
  PRIMARY KEY (user_id, recipe_id)
);

ALTER TABLE user_recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own recipe interactions"
  ON user_recipes FOR ALL
  USING (user_id = auth.uid());

-- ============================================
-- COOKING SESSIONS (history)
-- ============================================
CREATE TABLE cooking_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  recipe_id UUID REFERENCES recipes(id),
  group_id UUID REFERENCES family_groups(id),
  started_at TIMESTAMPTZ NOT NULL,
  completed_at TIMESTAMPTZ,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  feedback TEXT,
  waste_reduced BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_cooking_user ON cooking_sessions(user_id);
CREATE INDEX idx_cooking_date ON cooking_sessions(started_at);

-- RLS
ALTER TABLE cooking_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cooking sessions"
  ON cooking_sessions FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own cooking sessions"
  ON cooking_sessions FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- ============================================
-- NOTIFICATIONS
-- ============================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  data JSONB,
  is_read BOOLEAN DEFAULT FALSE,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_notif_user_unread ON notifications(user_id, is_read);

-- RLS
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  USING (user_id = auth.uid());

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to relevant tables
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pantry_items_updated_at
  BEFORE UPDATE ON pantry_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shopping_items_updated_at
  BEFORE UPDATE ON shopping_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_recipes_updated_at
  BEFORE UPDATE ON recipes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- INITIAL DATA (optional)
-- ============================================

-- Insert some sample public recipes
INSERT INTO recipes (title, description, prep_time, cook_time, servings, difficulty, category, ingredients, steps, is_public) VALUES
('Pasta aglio olio e peperoncino', 'Classico italiano veloce e saporito', 5, 10, 4, 'facile', 'pranzo',
 '[{"name":"Spaghetti","quantity":400,"unit":"g"},{"name":"Aglio","quantity":3,"unit":"spicchi"},{"name":"Olio EVO","quantity":50,"unit":"ml"},{"name":"Peperoncino","quantity":1,"unit":"pz"}]'::jsonb,
 '[{"order":1,"description":"Metti a bollire acqua salata per la pasta"},{"order":2,"description":"Nel frattempo taglia finemente aglio e peperoncino"},{"order":3,"description":"Cuoci la pasta al dente"},{"order":4,"description":"Soffriggi aglio e peperoncino in olio","timer_minutes":2},{"order":5,"description":"Scola la pasta e manteca con il soffritto"}]'::jsonb,
 TRUE);

COMMENT ON TABLE profiles IS 'User profiles with dietary preferences and health goals';
COMMENT ON TABLE pantry_items IS 'Items currently in user pantry with expiry tracking';
COMMENT ON TABLE shopping_items IS 'Shared shopping list items with real-time sync';
COMMENT ON TABLE recipes IS 'Recipe database with AI-generated and user-created entries';
