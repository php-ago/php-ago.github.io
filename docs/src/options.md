---
outline: deep
title: Options - 5.x
description: Learn how to use options in Ago library
---

# Options
The `trans` method is [variadic](https://en.wikipedia.org/wiki/Variadic_function) and accepts multiple options. You can pass them as a list of arguments separated by commas.

::: code-group
```php [Static]
use Serhii\Ago\TimeAgo;
use Serhii\Ago\Option;

$output = TimeAgo::trans('-30 seconds', Option::ONLINE);

echo $output; // "Online"
```

```php [Instance]
use Serhii\Ago\Ago;
use Serhii\Ago\Option;

$ago = new Ago();
$output = $ago->trans('-30 seconds', Option::ONLINE);

echo $output; // "Online"
```
:::

Here are more examples with different options:

::: code-group
```php [Static]
use Serhii\Ago\Option;
use Serhii\Ago\TimeAgo;

echo TimeAgo::trans('yesterday'); // "1 day ago"
echo TimeAgo::trans('yesterday', Option::NO_SUFFIX); // "1 day"
echo TimeAgo::trans(time(), Option::ONLINE); // "Online"
echo TimeAgo::trans(time(), Option::JUST_NOW); // "Just now"
```

```php [Instance]
use Serhii\Ago\Option;
use Serhii\Ago\Ago;

$ago = new Ago();

echo $ago->trans('yesterday'); // "1 day ago"
echo $ago->trans('yesterday', Option::NO_SUFFIX); // "1 day"
echo $ago->trans(time(), Option::ONLINE); // "Online"
echo $ago->trans(time(), Option::JUST_NOW); // "Just now"
```
:::

## Available options
All options are available in [Serhii\Ago\Option](https://github.com/php-ago/ago/blob/master/src/Option.php) enum.

| Option    | Description |
| --------- | ----------- |
| `ONLINE`    | Display "Online" if date interval within 60 seconds. After 60 seconds output will be the same as usually "x time ago" format. Incompatible with option `JUST_NOW`. |
| `NO_SUFFIX` | Remove suffix from date and have `5 minutes` instead of `5 minutes ago`. |
| `JUST_NOW`  | Prints `Just now` when time is within 1 minutes. For example instead of `34 seconds ago` it will print `Just now`. Incompatible with option `ONLINE`. |
| `UPCOMING`  | Removes the suffix ago when the date is in the future. **This option is enabled by default, there is no need to pass it. It's available for internal use**. |
| `RESET_CONF`  | Resets your configuration to default values. It's especially useful in testing when you need to reset the configuration to default values. Not supported for `Ago` instances; passing it throws `InvalidOptionsException`. |
