import { useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import { useProduct } from '@/entities/product'
import { useCurrentUser } from '@/entities/user'
import { ProductForm } from '@/features/product-form'
import { routes } from '@/shared/config/routes'
import { FormCard } from '@/shared/ui/form-card'
import { PageMessage } from '@/shared/ui/page-message'
import { Skeleton } from '@/shared/ui/skeleton'

export const ProductEditPage = () => {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data: user } = useCurrentUser()
  const { data: product, error } = useProduct(id)

  if (!product) {
    return error ? (
      <PageMessage title="Mahsulotni ochib bo'lmadi" description={error.message} />
    ) : (
      <Skeleton className="mx-auto h-128 w-full max-w-md rounded-xl" />
    )
  }
  if (product.ownerId !== user?.id) {
    return <PageMessage title="Bu mahsulot sizga tegishli emas" />
  }

  const handleSuccess = () => {
    toast.success("O'zgarishlar saqlandi")
    navigate(routes.myProducts)
  }

  return (
    <FormCard title="Mahsulotni tahrirlash">
      <ProductForm key={product.id} product={product} onSuccess={handleSuccess} />
    </FormCard>
  )
}
