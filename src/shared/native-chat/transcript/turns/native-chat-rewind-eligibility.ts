import type { AgentSessionRewindSupport } from '../../../agent-session/lifecycle/rewind/agent-session-rewind'
import type { NativeChatMessage } from '../../native-chat-types'

/** Keep in-doubt rewind support available; the live status latch resolves it, not this cached read. */
export function nativeChatRewindOffered(support: AgentSessionRewindSupport | undefined): boolean {
  return support !== undefined && (support.supported || support.reason === 'outcome-unknown')
}

/** Offer only own top-level turn openers with recoverable images; rewinding steers would discard their opener too. */
export function nativeChatRowOffersRewind(
  message: NativeChatMessage,
  slot: { depth: number; turnKey: string | undefined },
  hasDeliveryNotice: boolean
): boolean {
  return (
    message.role === 'user' &&
    slot.depth === 0 &&
    slot.turnKey === message.id &&
    !hasDeliveryNotice &&
    message.queued !== true &&
    message.command === undefined &&
    message.sentAs === undefined &&
    message.from === undefined &&
    message.asker === undefined &&
    message.automationRun === undefined &&
    message.blocks.every((block) => block.type !== 'image-ref' || Boolean(block.path))
  )
}

/** Map each turn key to the next turn's opening user message id when it is itself a rewindable turn opener. */
export function nativeChatNextRewindTurnByTurn(
  messages: readonly NativeChatMessage[],
  turnKeys: readonly (string | undefined)[],
  hasDeliveryNotice: (messageId: string) => boolean
): ReadonlyMap<string, string> {
  const nextByTurn = new Map<string, string>()
  let previousTurnKey: string | undefined
  for (let index = 0; index < messages.length; index++) {
    const turnKey = turnKeys[index]
    if (!turnKey || turnKey === previousTurnKey) {
      continue
    }
    const message = messages[index]!
    if (
      previousTurnKey !== undefined &&
      nativeChatRowOffersRewind(message, { depth: 0, turnKey }, hasDeliveryNotice(message.id))
    ) {
      nextByTurn.set(previousTurnKey, message.id)
    }
    previousTurnKey = turnKey
  }
  return nextByTurn
}
