<!-- Test fixture: renders a signal read in markup, a $derived and an $effect. -->
<script lang="ts">
    let { read, onRead }: { read: () => unknown; onRead?: (value: unknown) => void } = $props();

    const derived = $derived(String(read()).toUpperCase());

    $effect(() => {
        onRead?.(read());
    });
</script>

<output name="value">{String(read())}</output>
<output name="derived">{derived}</output>
