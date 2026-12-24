---
title: 'snapfit 0.5.0 is released, with async containers'
date: 2026-12-23
time: '22:08'
project: 'snapfit'
---

`async = true` on a singleton awaits what builds it, and the container is then built with `new().await`, or `try_new().await` when a singleton can also fail; snapfit depends on no async runtime, so it runs on whichever one the program already uses. `#[container(concurrent_build = true)]` starts each singleton as soon as the singletons it needs are built, so independent services start at once, and after a first failure no new build starts. `async = true` on a transient makes its getter and its provider's `get` async, and so does receiving a fresh value of one. `#[container(field_defaults(...))]` sets the defaults of every field that does not say otherwise, and replaces the container's `leaf_build`; that and a handful of rarer changes can stop code written for 0.4.0 from compiling, and the notes name each. The book's 0.5 edition teaches async containers, concurrent builds and async transients in three new chapters.

[The release on GitHub](https://github.com/marlon-sousa/snapfit-rs/releases/tag/v0.5.0) has the notes, and [the book](https://marlon-sousa.com/snapfit-rs/book/v0.5.0/18-waiting-while-the-shop-starts/) has an edition for this version.
