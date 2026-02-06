'use client';

import * as Select from '@radix-ui/react-select'
import styles from "@/app/page.module.css";
import {ChevronDownIcon} from "@radix-ui/react-icons";

interface SelectOption <T extends string>{
  value: T;
  label: string;
}

interface SortSelectProps <T extends string>{
  title: string;
  value: T;
  onChange: (value: T) => void;
  sortOptions: SelectOption<T>[]
}

// 공통 컴포넌트로 빼기
function SortSelect<T extends string>({title, value, onChange, sortOptions}: SortSelectProps<T>){
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger className={styles.SelectTrigger}>
        <Select.Value placeholder={title} />
        <Select.Icon className={styles.SelectIcon}>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className={styles.SelectContent}>
          <Select.ScrollUpButton className={styles.SelectScrollButton} />
          <Select.Viewport className={styles.SelectViewport}>
            <Select.Group>
              <Select.Label className={styles.SelectLabel}>Sort</Select.Label>
            {
              sortOptions.map((option ) => (
                <Select.Item key={option.value} className={styles.SelectItem} value={option.value}>
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator />
                  <Select.Separator className={styles.SelectSeparator}/>
                </Select.Item>
              ))
            }
            </Select.Group>
          </Select.Viewport>
          <Select.ScrollDownButton className={styles.SelectScrollButton} />
          <Select.Arrow />
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}

export default SortSelect;