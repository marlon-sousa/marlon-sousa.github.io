---
title: 'snapfit 0.4.0 is released, with transients'
date: 2026-12-08
time: '20:07'
project: 'snapfit'
---

A field marked `#[transient]` is built anew on every get, and owned by whoever asked, where a singleton is built once and shared. A singleton that depends on a transient never receives one value of it to keep: it receives the transient's provider, whose `get()` makes a fresh value on every call. `context = Address` makes a transient take a value only its caller knows, passed to its getter and its provider and on to whatever is built from it. `fallible = true` lets a transient fail, and `error = <Type>` lets it fail with an error type of your own, which the caller gets back whole; the container itself is still built with `new()`. The book's 0.4 edition teaches transients and providers, then contexts and failures, in two new chapters.

[The release on GitHub](https://github.com/marlon-sousa/snapfit-rs/releases/tag/v0.4.0) has the notes, and [the book](https://marlon-sousa.com/snapfit-rs/book/v0.4.0/16-a-fresh-value-for-every-use/) has an edition for this version.
