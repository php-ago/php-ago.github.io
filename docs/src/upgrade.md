---
outline: deep
title: Upgrade Guide - 5.x
description: Learn how to upgrade Ago library from 4.x to 5.x
---

# Upgrade Guide from Version 4.x to 5.x

**Version 5** introduces a few breaking changes, but the upgrade process stays simple. Below are all the steps needed to move from version `4.x` to `5.x`.

The process should take approximately 5 to 10 minutes, depending on the complexity of your application and the extent of your configurations.

:::tip Possible Steps
Some steps are marked with <Badge type="warning" text="possible" />, as they may not apply to you if you're not using the specific configurations or features mentioned.
:::

## Step 1: Update `composer.json`

The first step is to update your `composer.json` file to require the latest version of the Ago library. Replace the version of `serhii/ago` with `^5.0` as shown below:

```json
{
    "require": {
        "serhii/ago": "^5.0"
    }
}
```

## Step 2: Composer Update
Run the update command to update the Ago library to the version `^5.0`

```bash
composer update serhii/ago:^5.0
```

## Step 3: Upgrade PHP to 8.3 or Higher
Version `5.x` drops support for PHP `8.1` and `8.2`. The minimum supported PHP version is now `8.3`. Check your current PHP version:

```bash
php -v
```

If you are on an older version, upgrade PHP and update the `php` constraint in your `composer.json`:

```json
{
    "require": {
        "php": "^8.3",
        "serhii/ago": "^5.0"
    }
}
```

## Step 4: Check Language Codes <Badge type="warning" text="possible" />
In `4.x`, passing an unsupported language code to the `Config` class only triggered a deprecation notice, so the app kept working. In `5.x`, it throws an `InvalidArgumentException` instead:

```php
use Serhii\Ago\Config;

new Config(lang: 'xx'); // InvalidArgumentException: [Ago]: Unsupported language: xx
```

Make sure you only use [supported languages](/what-is-ago.html#supported-languages). The recommended way is to use the constants from the `Lang` class:

```php
use Serhii\Ago\Config;
use Serhii\Ago\Lang;

$config = new Config(lang: Lang::EN);
```

## Step 5: Remove `Option::RESET_CONF` <Badge type="warning" text="possible" />
`Option::RESET_CONF` was removed in `5.x`. If you used it to reset the configuration before getting the output, use `TimeAgo::reconfigure()` or the immutable `Ago` class instead.

::: code-group
```php [Before]
use Serhii\Ago\Option;
use Serhii\Ago\TimeAgo;

echo TimeAgo::trans('-5 minutes', Option::RESET_CONF);
```

```php [After]
use Serhii\Ago\TimeAgo;

TimeAgo::reconfigure();
echo TimeAgo::trans('-5 minutes');
```
:::
