import Post from '#models/post'
import PostPolicy from '#policies/post_policy'
import { createPostValidator, updatePostValidator } from '#validators/post'
import type { HttpContext } from '@adonisjs/core/http'

export default class PostsController {
  async showForm({ view }: HttpContext) {
    try {
      const posts = await Post.all()
      return view.render('pages/post', { posts })
    } catch (error) {}
  }
  async createPost({ request, auth, response, bouncer }: HttpContext) {
    const userId = auth.user!.id
    console.log(userId)
    try {
      await bouncer.with(PostPolicy).authorize('create')
      const payload = await request.validateUsing(createPostValidator)
      console.log(payload)
      const post = await Post.create({
        title: payload.title,
        description: payload.description,
        userId,
      })
      console.log(post)
      return response.redirect().toRoute('post')
    } catch (error) {
      error.message
    }
  }

  async updatePost({ request, params, session, bouncer, response }: HttpContext) {
    try {
      const post = await Post.findOrFail(params.id)

      if (await bouncer.with(PostPolicy).denies('editPost', post)) {
        return response.forbidden('Vous ne pouvez pas modifier ce post')
      }
      const payload = await request.validateUsing(updatePostValidator)

      post.merge({ ...payload })
      await post.save()
      session.flash('Success', 'La mise a jour a reussi avec succes')
      return response.redirect().toRoute('post')
    } catch (error) {
      error.message
    }
  }
}
