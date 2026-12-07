import { supabase } from "@/lib/supabase";

export async function fetchTable<T>(table: string, select: string, order = "created_at"): Promise<T[]> {
  const { data, error } = await supabase.from(table).select(select).order(order, { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as T[];
}

export async function updateRow(table: string, id: string, patch: Record<string, unknown>) {
  const { error } = await supabase.from(table).update(patch).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function insertRow(table: string, values: Record<string, unknown>) {
  const { error } = await supabase.from(table).insert(values);
  if (error) throw new Error(error.message);
}

export async function deleteRow(table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw new Error(error.message);
}
