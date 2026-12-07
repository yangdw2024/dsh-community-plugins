/**
 * Inert host entry kept so existing profiles and the aggregate resolve the row.
 * @module @linxin666/dsh-client-ui-community-plugins
 */

import type { Context } from '@deepseek-ai/cordis'
import { mountOnce } from './mount-once.ts'

export const name = 'ui-community-plugins'

export const inject = []

export const apply = mountOnce('@linxin666/dsh-client-ui-community-plugins', (_ctx: Context) => {})
