import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { Product } from '@/entities/product'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/shared/ui/field'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import { Textarea } from '@/shared/ui/textarea'
import {
  existingProductSchema,
  newProductSchema,
  type ProductFormInput,
  type ProductFormValues,
} from '../model/schema'
import { useSaveProduct } from '../model/useSaveProduct'
import { ImageField } from './ImageField'

interface ProductFormProps {
  /** The product to edit. Leave out to create a new one. */
  product?: Product
  onSuccess: () => void
}

export const ProductForm = ({ product, onSuccess }: ProductFormProps) => {
  const save = useSaveProduct(product?.id)
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(product ? existingProductSchema : newProductSchema),
    defaultValues: {
      name: product?.name ?? '',
      description: product?.description ?? '',
      price: product?.price.toString() ?? '',
    },
  })

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values, { onSuccess }))} noValidate>
      <FieldGroup>
        <ImageField
          currentImageUrl={product?.imageUrl}
          error={errors.image?.message}
          onChange={(file) => setValue('image', file, { shouldValidate: true })}
        />
        <TextField id="name" label="Nomi" error={errors.name?.message} {...register('name')} />
        <TextField
          id="price"
          label="Narxi (so'm)"
          inputMode="numeric"
          placeholder="150 000"
          error={errors.price?.message}
          {...register('price')}
        />
        <Field data-invalid={Boolean(errors.description)}>
          <FieldLabel htmlFor="description">Tavsif</FieldLabel>
          <Textarea
            id="description"
            rows={5}
            aria-invalid={Boolean(errors.description)}
            {...register('description')}
          />
          <FieldError>{errors.description?.message}</FieldError>
        </Field>
        <FieldError>{save.error?.message}</FieldError>
        <SubmitButton isPending={save.isPending}>
          {product ? 'Saqlash' : "Mahsulot qo'shish"}
        </SubmitButton>
      </FieldGroup>
    </form>
  )
}
