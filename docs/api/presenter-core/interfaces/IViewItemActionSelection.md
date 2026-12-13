# Interface: IViewItemActionSelection

Identifies the current view item and its selected contextual action.

## Properties

### actionId

> `readonly` **actionId**: `string`

Identifier of the selected action.

***

### choiceId?

> `readonly` `optional` **choiceId?**: `string`

Identifier of the selected choice, required for actions that offer choices.

***

### resourceId

> `readonly` **resourceId**: `string`

Identifier of the view item, matched against `IViewMentionOption.resourceId`.
