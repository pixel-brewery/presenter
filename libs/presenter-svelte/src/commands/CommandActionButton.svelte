<!-- Test fixture: binds commands through the commandAction action. -->
<script lang="ts">
    import { commandAction } from './commandAction.js';
    import type { ICommandActionParameter } from './interfaces/ICommandActionParameter.js';

    let { parameter }: { parameter: ICommandActionParameter } = $props();
</script>

<button type="button" use:commandAction={parameter}>Run</button>
