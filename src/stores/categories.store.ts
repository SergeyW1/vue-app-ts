import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Category } from '@/interfaces/categories.interface.ts';
import { API_ROUTES, http } from '@/components/Api.ts';

export const useCategoriesStore = defineStore('categories', () => {
  const categoriesItems = ref<Category[]>([]);

  async function fetchCategories() {
    const { data } = await http.get<Category[]>(API_ROUTES.categories);
    categoriesItems.value = data;
  }

  async function createCategory() {
    const { data } = await http.post<Category>(API_ROUTES.categories, {
      name: 'Новая категория',
      alias: 'new',
    });
    categoriesItems.value.push(data);
  }

  return { categoriesItems, fetchCategories, createCategory };
});
