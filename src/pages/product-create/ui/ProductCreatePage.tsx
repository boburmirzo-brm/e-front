import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { ProductForm } from '@/features/product-form'
import { routes } from '@/shared/config/routes'
import { FormCard } from '@/shared/ui/form-card'

export const ProductCreatePage = () => {
  const navigate = useNavigate()

  const handleSuccess = () => {
    toast.success("Mahsulot qo'shildi")
    navigate(routes.myProducts)
  }

  return (
    <FormCard title="Yangi mahsulot">
      <ProductForm onSuccess={handleSuccess} />
    </FormCard>
  )
}
