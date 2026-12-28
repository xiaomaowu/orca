import { useNativeChatRewindConfirm } from '../../slack-mirror/native-chat-slack-mirror'
import { Undo2 } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/class-names'
import { useTranslate } from '@/i18n/use-translate'
import type { NativeChatRewindScope, NativeChatRewindSurface } from './use-native-chat-rewind-host'

export function NativeChatRewindAction({
  itemId,
  rewind,
  scope = 'before-user',
  className
}: {
  itemId: string
  rewind: NativeChatRewindSurface
  scope?: NativeChatRewindScope
  className?: string
}) {
  const t = useTranslate()
  const confirm = useNativeChatRewindConfirm()
  const label = t('components.native-chat.rewind.action', 'Undo to this point')
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={cn(
            'flex size-6 shrink-0 items-center justify-center rounded-md text-chat-foreground-faint transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-disabled:opacity-50',
            className
          )}
          aria-label={label}
          aria-description={rewind.disabledReason ?? undefined}
          aria-disabled={Boolean(rewind.disabledReason)}
          onClick={() => {
            if (!rewind.disabledReason) {
              void rewind.request(itemId, confirm, scope)
            }
          }}
        >
          <Undo2 className="size-3.5" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={4}>
        {rewind.disabledReason ?? label}
      </TooltipContent>
    </Tooltip>
  )
}
