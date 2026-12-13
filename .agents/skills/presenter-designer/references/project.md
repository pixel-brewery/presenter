# Presenter design contract

Presenter ships no product interface. Host applications own their theme, components and screens; the packages only bind presenter state and commands to host-rendered controls. Interaction decisions in this repository concern command binding, disabled-state reflection and event semantics on Mosaik and native elements.

Consult the local versioned catalog before changing how commands bind to Mosaik controls or their events. Use the repository's `mosaik` connection, which runs the pinned `@pixel-brewery/mosaik-mcp` package through `yarn exec mosaik-mcp`. Compare catalog APIs against the consumer's actual installed components, and verify the resulting binding in the owning adapter's integration tests.
