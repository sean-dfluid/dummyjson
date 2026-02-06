'use client';

import * as Select from '@radix-ui/react-select'
import styles from "@/app/page.module.css";
import {ChevronDownIcon} from "@radix-ui/react-icons";
import {SortOption} from "@/lib/types";

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SortSelect = ({value, onChange}: SortSelectProps) => {

  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger className={styles.SelectTrigger}>
        <Select.Value placeholder="Sorting" />
        <Select.Icon className={styles.SelectIcon}>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className={styles.SelectContent}>
          <Select.ScrollUpButton className={styles.SelectScrollButton} />
          <Select.Viewport className={styles.SelectViewport}>

            <Select.Group>
              <Select.Label className={styles.SelectLabel}>Price</Select.Label>
              <Select.Item className={styles.SelectItem} value="price_desc">
                <Select.ItemText>가격 높은 순</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
              <Select.Item className={styles.SelectItem} value="price_asc">
                <Select.ItemText>가격 낮은 순</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
            </Select.Group>

            <Select.Separator className={styles.SelectSeparator}></Select.Separator>

            <Select.Group>
              <Select.Label className={styles.SelectLabel}>Alpha</Select.Label>
              <Select.Item className={styles.SelectItem} value="title_asc">
                <Select.ItemText>A-Z</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
              <Select.Item className={styles.SelectItem} value="title_desc">
                <Select.ItemText>Z-A</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
            </Select.Group>

            <Select.Separator />
          </Select.Viewport>
          <Select.ScrollDownButton className={styles.SelectScrollButton} />
          <Select.Arrow />
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}

export default SortSelect;