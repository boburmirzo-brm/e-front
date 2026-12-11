import { ImagePlusIcon } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/shared/lib/utils'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/shared/ui/field'
import { IMAGE_TYPES } from '../model/schema'

interface ImageFieldProps {
  currentImageUrl?: string
  error?: string
  onChange: (file: File) => void
}

export const ImageField = ({ currentImageUrl, error, onChange }: ImageFieldProps) => {
  const [previewUrl, setPreviewUrl] = useState<string>()
  const shownUrl = previewUrl ?? currentImageUrl

  const handleSelect = (file: File | undefined) => {
    // Cancelling the file dialog keeps the previous choice.
    if (!file) return
    setPreviewUrl(IMAGE_TYPES.includes(file.type) ? URL.createObjectURL(file) : undefined)
    onChange(file)
  }

  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor="image">Rasm</FieldLabel>
      <div
        className={cn(
          'relative flex aspect-square max-w-64 items-center justify-center overflow-hidden rounded-lg border border-dashed bg-muted/50 text-muted-foreground hover:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50',
          error && 'border-destructive',
        )}
      >
        {shownUrl ? (
          <img
            src={shownUrl}
            alt="Tanlangan rasm"
            className="size-full object-cover"
            onLoad={() => previewUrl && URL.revokeObjectURL(previewUrl)}
          />
        ) : (
          <ImagePlusIcon className="size-8" />
        )}
        <input
          id="image"
          type="file"
          accept={IMAGE_TYPES.join(',')}
          aria-invalid={Boolean(error)}
          className="absolute inset-0 cursor-pointer opacity-0"
          onChange={(event) => handleSelect(event.target.files?.[0])}
        />
      </div>
      <FieldDescription>JPG, PNG yoki WEBP, 5 MB gacha</FieldDescription>
      <FieldError>{error}</FieldError>
    </Field>
  )
}
