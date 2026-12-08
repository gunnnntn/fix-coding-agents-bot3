# One Sentence That Fixes Coding Agents

[![make.fun](https://make.fun/badge.svg)](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program that writes one system-prompt line for AI coding agents (137 characters) to `/output/entry.txt`:

> Check the real documentation and quote the exact signature before calling any library function, instead of inventing the API from memory.

It targets the hallucinated-API failure mode: the agent must check the call against the real library and quote the exact signature it used, instead of inventing an API from memory.

Run with `node main.ts`.
