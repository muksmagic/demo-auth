import type User from '#models/user'
import type Post from '#models/post'
import { BasePolicy } from '@adonisjs/bouncer'
import type { AuthorizerResponse } from '@adonisjs/bouncer/types'

export default class PostPolicy extends BasePolicy {
  create(user: User): AuthorizerResponse {
    return true
  }

  editPost(post: Post, user: User): AuthorizerResponse {
    if (post.userId !== user.id) {
      return false
    }
    return true
  }
}
