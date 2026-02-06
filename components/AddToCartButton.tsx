'use client';

import {Product} from "@/lib/types";
import {useAddToCartMutation} from "@/hooks/useAddToCartMutation";
import * as Toast from '@radix-ui/react-toast'
import {useState} from "react";

export default function AddToCartButton({product}: {product: Product}) {
  const addToCart = useAddToCartMutation()
  const [toastOpen, setToastOpen] = useState(false);

  return (

    <Toast.Provider swipeDirection="right">
      <button
        type="button"
        onClick={() => addToCart.mutate({product, qty:1}, {
          onSuccess: () => {
            setToastOpen(true);
          }
        })}
        disabled={addToCart.isPending}
      >
        {addToCart.isPending ? "담는 중..." : "카트에 담기"}
      </button>

      <Toast.Root
        open={toastOpen}
        onOpenChange={setToastOpen}
        duration={2000}
        style={{width: "200px", backgroundColor: "#fff", color: 'black'}}
      >
        <Toast.Title >
          카트에 넣었습니다
        </Toast.Title>
        <Toast.Description >
          항목: {product.title}
        </Toast.Description>
        <Toast.Close>
          닫기
        </Toast.Close>
      </Toast.Root>

      <Toast.Viewport/>
    </Toast.Provider>
  )
}