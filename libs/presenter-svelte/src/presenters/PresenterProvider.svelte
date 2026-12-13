<!-- Test fixture: shares an externally owned presenter through setViewPresenter. -->
<script lang="ts">
    import type { IViewPresenter } from '@pixel-brewery/presenter-core';
    import { untrack } from 'svelte';
    import PresenterStatus from './PresenterStatus.svelte';
    import { setViewPresenter } from './setViewPresenter.js';

    let { presenter }: { presenter: IViewPresenter } = $props();

    setViewPresenter(untrack(() => presenter));
</script>

<PresenterStatus />
