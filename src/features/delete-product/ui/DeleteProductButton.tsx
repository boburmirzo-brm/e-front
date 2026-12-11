import { Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'
import type { Product } from '@/entities/product'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/ui/alert-dialog'
import { Button } from '@/shared/ui/button'
import { useDeleteProduct } from '../model/useDeleteProduct'

interface DeleteProductButtonProps {
  product: Product
}

export const DeleteProductButton = ({ product }: DeleteProductButtonProps) => {
  const deleteProduct = useDeleteProduct()

  const handleDelete = () =>
    deleteProduct.mutate(product.id, {
      onSuccess: () => toast.success("Mahsulot o'chirildi"),
      onError: (error) => toast.error(error.message),
    })

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm" disabled={deleteProduct.isPending}>
          <Trash2Icon />
          O'chirish
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Mahsulot o'chirilsinmi?</AlertDialogTitle>
          <AlertDialogDescription className="wrap-anywhere">
            «{product.name}» butunlay o'chiriladi. Buni ortga qaytarib bo'lmaydi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleDelete}>
            O'chirish
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
