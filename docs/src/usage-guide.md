---
outline: deep
title: Usage Guide - 5.x
description: Learn how to use Ago library in your application
---

# Usage Guide
The main interaction with the library is through the `Serhii\Ago\TimeAgo` class that provides a simple and intuitive API to convert dates to human-readable strings.

The main method that you will use is `trans(date, ...options)`, which stands for translate. It accepts a date in various formats and returns the final final output. Let's look at what formats you can pass to this method.

## Simple Usage
For basic usage, simply provide a past or future date, and the library will calculate and output the time interval relative to that date.

::: code-group
```php [Static]
use Serhii\Ago\TimeAgo;

$out = TimeAgo::trans('-33 minutes');

echo $out; // outputs "33 minutes ago"
```

```php [Instance]
use Serhii\Ago\Ago;

$ago = new Ago();
$out = $ago->trans('-33 minutes');

echo $out; // outputs "33 minutes ago"
```
:::

When you pass the future date, it removes the unnecessary suffix. It's very convenient for outputting the time left until a certain event to make a user-friendly countdown.

::: code-group
```php [Static]
use Serhii\Ago\TimeAgo;

$out = TimeAgo::trans('midnight 1 January next year');

echo $out; // outputs time left to New Year
```

```php [Instance]
use Serhii\Ago\Ago;

$ago = new Ago();
$out = $ago->trans('midnight 1 January next year');

echo $out; // outputs time left to New Year
```
:::

## Long-Running Workers

`TimeAgo` uses a process-wide static singleton for its configuration. In long-running workers (FrankenPHP, RoadRunner, Swoole, Laravel Octane), calling `TimeAgo::configure()` or `Lang::set()` in one request persists into subsequent requests.

For request-isolated configuration, use the immutable `Ago` class instead:

```php
use Serhii\Ago\Ago;
use Serhii\Ago\Config;
use Serhii\Ago\Lang;
use Serhii\Ago\Option;

$ago = new Ago(new Config(lang: Lang::RU));
echo $ago->trans('-33 minutes', Option::NO_SUFFIX);
```

:::warning Static Configuration Leaks Between Requests
If you keep using static `TimeAgo` in a long-running worker, call `TimeAgo::reconfigure()` explicitly at request boundaries (including error paths) to reset the configuration.
:::

## Passing Other Inputs
Other than an integer timestamp, you can also pass other formats that you can read in the next section ["Supported Formats"](/usage-guide.html#passing-other-inputs).

### String Date
String date will be processed by the PHP's [`strtotime`](https://www.php.net/manual/en/function.strtotime.php) function with the server's timezone. Which is one of the most powerful function in PHP to parse about any English textual datetime description into a Unix timestamp.

::: code-group
```php [Static]
use Serhii\Ago\TimeAgo;

echo TimeAgo::trans('-10 seconds'); // "10 seconds ago"
```

```php [Instance]
use Serhii\Ago\Ago;

$ago = new Ago();
echo $ago->trans('-10 seconds'); // "10 seconds ago"
```
:::

### Unix Timestamp Date
Excepts a Unix timestamp, that is a number of seconds since the Unix Epoch (January 1 1970 00:00:00 GMT).

::: code-group
```php [Static]
use Serhii\Ago\TimeAgo;

echo TimeAgo::trans(time() - 86400); // "1 day ago"
```

```php [Instance]
use Serhii\Ago\Ago;

$ago = new Ago();
echo $ago->trans(time() - 86400); // "1 day ago"
```
:::

### PHP's DateTime Class
You can also pass an instance of PHP's [DateTime](https://www.php.net/manual/en/class.datetime.php) or [DateTimeImmutable](https://www.php.net/manual/en/class.datetimeimmutable.php) classes.

::: code-group
```php [Static]
use Serhii\Ago\TimeAgo;
use DateTimeImmutable;
use DateTime;

$date = new DateTime('-5 minutes');
echo TimeAgo::trans($date); // "5 minutes ago"

$date = new DateTimeImmutable('+5 minutes');
echo TimeAgo::trans($date); // "5 minutes"
```

```php [Instance]
use Serhii\Ago\Ago;
use DateTimeImmutable;
use DateTime;

$ago = new Ago();

$date = new DateTime('-5 minutes');
echo $ago->trans($date); // "5 minutes ago"

$date = new DateTimeImmutable('+5 minutes');
echo $ago->trans($date); // "5 minutes"
```
:::

### External Libraries
Every class that implements PHP's [DateTimeInterface](https://www.php.net/manual/en/class.datetimeinterface.php) can be passed to the `trans()` method, including external libraries like [Carbon](https://github.com/briannesbitt/Carbon).

::: code-group
```php [Static]
use Carbon\CarbonImmutable;
use Serhii\Ago\TimeAgo;
use Carbon\Carbon;

$date = Carbon::now()->subDay();
echo TimeAgo::trans($date); // "1 day ago"

$date = CarbonImmutable::now()->subDay();
echo TimeAgo::trans($date); // "1 day ago"
```

```php [Instance]
use Carbon\CarbonImmutable;
use Serhii\Ago\Ago;
use Carbon\Carbon;

$ago = new Ago();

$date = Carbon::now()->subDay();
echo $ago->trans($date); // "1 day ago"

$date = CarbonImmutable::now()->subDay();
echo $ago->trans($date); // "1 day ago"
```
:::

## Supported Formats
As the first argument, the `trans(date, ...options)` method accepts the following formats:

| Type     | Description | Example |
| -------- | ----------- | ------- |
| `int`    | Unix timestamp that can be returned from the `time()` or `strtotime()` functions | `1733493575` |
| `string` | Any date string supported by the PHP's `DateTime` constructor. Refer to [DateTime](https://www.php.net/manual/en/class.datetime.php) docs to learn about string formats | `2024-12-06 12:00:00` |
| `DateTime` | An instance of the `DateTime`, `DateTimeImmutable` or any other class that follows PHP's [DateTimeInterface](https://www.php.net/manual/en/class.datetimeinterface.php). It could an instance of external libraries like [Carbon](https://github.com/briannesbitt/Carbon), since it also follows the `DateTimeInterface` | `new DateTime('now')` |

## Rounding
All time units are rounded down (floored), so the output never overstates elapsed time. For example, 90 seconds is shown as `1 minute ago` and 11 days as `1 week ago`.

Months and years use fixed durations - **30 days** for a month and **365 days** for a year - instead of calendar months or leap years, so the same time span always produces the same result.

| Unit | Range | Notes |
| ---- | ----- | ----- |
| Seconds | `< 60 seconds` | |
| Minutes | `1 - 59 minutes` | |
| Hours | `1 - 23 hours` | |
| Days | `1 - 6 days` | |
| Weeks | `1 - 3 weeks` | 7 - 27 days |
| Months | `1 - 11 months` | 28 - 364 days (`28 - 29` days -> `1 month`, `360 - 364` days -> `11 months`) |
| Years | `>= 365 days` | |

::: code-group
```php [Static]
use Serhii\Ago\TimeAgo;

echo TimeAgo::trans('-90 seconds'); // "1 minute ago"
echo TimeAgo::trans('-11 days');    // "1 week ago"
echo TimeAgo::trans('-46 days');    // "1 month ago"
echo TimeAgo::trans('-364 days');   // "11 months ago"
echo TimeAgo::trans('-365 days');   // "1 year ago"
```

```php [Instance]
use Serhii\Ago\Ago;

$ago = new Ago();

echo $ago->trans('-90 seconds'); // "1 minute ago"
echo $ago->trans('-11 days');    // "1 week ago"
echo $ago->trans('-46 days');    // "1 month ago"
echo $ago->trans('-364 days');   // "11 months ago"
echo $ago->trans('-365 days');   // "1 year ago"
```
:::
