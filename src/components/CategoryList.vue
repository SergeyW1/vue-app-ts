<script setup lang="ts">
import { onMounted } from 'vue';
import ButtonIcon from '@/components/ButtonIcon.vue';
import IconPlus from '@/components/icons/IconPlus.vue';
import { useCategoriesStore } from '@/stores/categories.store.ts';

const store = useCategoriesStore();

onMounted(() => {
  store.fetchCategories();
});
</script>

<template>
  <ul class="category-list">
    <li class="list-item" v-for="item in store.categoriesItems" :key="item.id">
      <a :href="`/${item.alias}`">{{ item.name }}</a>
    </li>
    <li>
      <ButtonIcon @click="store.createCategory">
        <IconPlus />
      </ButtonIcon>
    </li>
  </ul>
</template>

<style scoped>
.category-list {
  display: flex;
  flex-direction: column;
  gap: 34px;
  margin: 0;
  padding: 0;
}
.list-item {
  list-style: none;
}
.list-item a {
  text-decoration: none;
  font-size: 14px;
  transition: all 0.5s;
  color: var(--color-fg);
}
.list-item a:hover {
  font-size: 24px;
  font-weight: 700;
}
</style>
