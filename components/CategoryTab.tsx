'use client';

import * as Tabs from "@radix-ui/react-tabs";
import styles from "@/app/page.module.css";
import {Category} from "@/lib/types";

interface CategoryTabProps {
  value: string;
  categories: Category[];
  onChange: (value: string) => void;
}

const CategoryTab = ({value, categories, onChange}: CategoryTabProps) => {

  return (
    <>
      <h2>카테고리 선택</h2>
      <Tabs.Root value={value} onValueChange={onChange}>
        <Tabs.List>
          {categories.map((category) => (
            <Tabs.Trigger key={category.slug} value={category.slug} className={styles.category}>
              {category.name}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Tabs.Root>
    </>
  )
}

export default CategoryTab