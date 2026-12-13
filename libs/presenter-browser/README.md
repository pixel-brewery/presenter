# @pixel-brewery/presenter-browser

DOM command binding shared by every Presenter framework adapter. `CommandBinding` attaches one
listener per event of an event-to-command map, resolves the command parameter (explicit parameter,
then `parameterFromEvent`, then `CustomEvent.detail`, then the event), prevents the default action and
stops propagation unless disabled, gates execution with `canExecute`, and disables a host whose
`click` command cannot execute. Modifier events such as `keydown.enter` are rejected.

Adapters call `update(bindings)` when the bindings change, `reflectDisabledState()` from a reactive
effect and `dispose()` with the host. `readLocationPath()` supplies the browser path to a
`ViewMentionRegistry` outside a router.
