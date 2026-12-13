# Interface: IViewItemActionChoice

One dynamically supplied choice of a contextual item action.

## Properties

### descriptionKey?

> `readonly` `optional` **descriptionKey?**: `string`

Translation key of a longer description.

***

### disabled?

> `readonly` `optional` **disabled?**: `boolean`

Whether the choice is shown but cannot be executed.

***

### dividerAfter?

> `readonly` `optional` **dividerAfter?**: `boolean`

Whether a divider follows the choice.

***

### iconName?

> `readonly` `optional` **iconName?**: `string`

Name of the icon shown with the choice.

***

### id

> `readonly` **id**: `string`

Identifier of the choice, unique within its action.

***

### label?

> `readonly` `optional` **label?**: `string`

Literal label; takes precedence over `labelKey`.

***

### labelKey?

> `readonly` `optional` **labelKey?**: `string`

Translation key of the label.

***

### testIdSuffix?

> `readonly` `optional` **testIdSuffix?**: `string`

Suffix the host application appends to its test identifier of the choice.
