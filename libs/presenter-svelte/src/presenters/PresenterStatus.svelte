<!-- Test fixture: resolves the provided presenter and renders its lifecycle state. -->
<script lang="ts">
    import { getViewPresenter } from './getViewPresenter.js';

    const presenter = getViewPresenter();
</script>

<output name="initialized">{presenter.initialized()}</output>
<output name="loading">{presenter.isLoading()}</output>
