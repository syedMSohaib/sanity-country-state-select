import type * as Typed from '@sanity-typed/types'
import {definePlugin as definePluginUntyped, defineType as defineTypeUntyped} from 'sanity'

// `@sanity-typed/types` is an optional peer, so nothing here may import it at runtime. Its helpers
// are these `sanity` functions with stricter types, and `castFromTyped` returns its argument.
export const definePlugin = definePluginUntyped as unknown as typeof Typed.definePlugin
export const defineType = defineTypeUntyped as unknown as typeof Typed.defineType
export const castFromTyped = ((typed) => typed) as typeof Typed.castFromTyped

export type {ObjectDefinition} from '@sanity-typed/types'
