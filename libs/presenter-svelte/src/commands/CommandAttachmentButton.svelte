<!-- Test fixture: binds commands through commandAttachment with a disabled option read from a signal. -->
<script lang="ts">
    import type { CommandBindings } from '@pixel-brewery/presenter-browser';
    import { commandAttachment } from './commandAttachment.js';

    let { bindings, parameter, disabled }: { bindings: CommandBindings; parameter?: unknown; disabled: () => boolean } = $props();
</script>

<button type="button" {@attach commandAttachment(bindings, { parameter, disabled: disabled() })}>Run</button>
