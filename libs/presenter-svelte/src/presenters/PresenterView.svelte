<!-- Test fixture: owns a presenter through useViewPresenter and renders a descendant that resolves it. -->
<script lang="ts">
    import type { IViewPresenter } from '@pixel-brewery/presenter-core';
    import PresenterStatus from './PresenterStatus.svelte';
    import { useViewPresenter } from './useViewPresenter.js';

    let { factory }: { factory: () => IViewPresenter } = $props();

    useViewPresenter(() => factory());
</script>

<PresenterStatus />
