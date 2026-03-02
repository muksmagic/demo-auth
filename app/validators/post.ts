import vine from '@vinejs/vine'

export const createPostValidator = vine.create({
  title: vine.string().minLength(3).maxLength(30),
  description: vine.string().minLength(6).maxLength(255),
})

export const updatePostValidator = vine.create(createPostValidator.schema.clone())
