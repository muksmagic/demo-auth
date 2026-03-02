import { PostSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import User from './user.ts'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Post extends PostSchema {
  static merge(arg0: { title: string; description: string }) {
      throw new Error('Method not implemented.')
  }
  @belongsTo(() => User)
  declare users: BelongsTo<typeof User>
}
