// Name: Scoped Variables
// ID: Den4ik12ScopedVariables
// Description: Create disposable scoped variables.
// By: Den4ik-12 <https://scratch.mit.edu/users/Den4ik-12/>
// License: MPL-2.0

(function (Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) {
    throw new Error(
      'Extension "Scoped Variables" must run unsandboxed! Please enable the unsandboxed mode when loading the extension.'
    );
  }

  const vm = Scratch.vm;
  const runtime = vm.runtime;
  const Cast = Scratch.Cast;
  const NormalArray = Scratch.NormalArray;

  const EXT_ID = "Den4ik12ScopedVariables";
  const EXT_ICON =
    "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgdmVyc2lvbj0iMS4xIgogICB3aWR0aD0iMjA1IgogICBoZWlnaHQ9IjIwNSIKICAgdmlld0JveD0iMCAwIDIwNSAyMDUiCiAgIGlkPSJzdmc4IgogICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzCiAgICAgaWQ9ImRlZnM4IiAvPgogIDxwYXRoCiAgICAgZD0ibSAyLjUsMTAyLjUgYyAwLC01NS4yMjg0NyA0NC43NzE1MywtMTAwIDEwMCwtMTAwIDU1LjIyODQ3LDAgMTAwLDQ0Ljc3MTUzIDEwMCwxMDAgMCw1NS4yMjg0NyAtNDQuNzcxNTMsMTAwIC0xMDAsMTAwIC01NS4yMjg0NywwIC0xMDAsLTQ0Ljc3MTUzIC0xMDAsLTEwMCB6IgogICAgIGZpbGw9IiNlNzRjM2MiCiAgICAgc3Ryb2tlPSIjYjAzYTJlIgogICAgIHN0cm9rZS13aWR0aD0iNSIKICAgICBpZD0icGF0aDEiCiAgICAgc3R5bGU9Im1peC1ibGVuZC1tb2RlOm5vcm1hbDtmaWxsOiM2Y2JlYmU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiM0YTgzODM7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6MTA7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgLz4KICA8cGF0aAogICAgIGNsYXNzPSJibG9ja2x5UGF0aCBibG9ja2x5QmxvY2tCYWNrZ3JvdW5kIgogICAgIHN0cm9rZT0iI2NmOGIxNyIKICAgICBmaWxsPSIjZmZhYjE5IgogICAgIGZpbGwtb3BhY2l0eT0iMSIKICAgICBkPSJtIDI3LjQ5OTk5OSw0Ny4wMjQ0ODcgYyAwLC0zLjI4ODEzMiAyLjY2NTUzNiwtNS45NTM2NzMgNS45NTM2NzEsLTUuOTUzNjczIGggNS45NTM2NzEgYyAxLjk4NDU1OCwwIDIuOTc2ODMsMC41NTgxNjIgMy45NjkxMTQsMS4xMTYzMTIgbCAyLjM4MTQ2OCwxLjc4NjExMiBjIDAuOTkyMjg4LDAuNTU4MTM3IDEuOTg0NTU5LDEuMTE2MzExIDMuOTY5MTE3LDEuMTE2MzExIGggNy4xNDQ0MDUgYyAxLjk4NDU1NywwIDIuOTc2ODI5LC0wLjU1ODE3NCAzLjk2OTExMywtMS4xMTYzMTEgbCAyLjM4MTQ2OSwtMS43ODYxMTIgYyAwLjk5MjI4NSwtMC41NTgxNSAxLjk4NDU2LC0xLjExNjMxMiAzLjk2OTExNCwtMS4xMTYzMTIgSCAxNzEuNTQ2MzggYyAzLjI4ODExLDAgNS45NTM2MiwyLjY2NTU0MSA1Ljk1MzYyLDUuOTUzNjczIHYgMjYuMTk2MTU0IGMgMCwzLjI4ODEyNSAtMi42NjU1MSw1Ljk1MzY3MiAtNS45NTM2Miw1Ljk1MzY3MiBIIDg2LjQ0MTM0NCA4My4yMTY0NDcgYyAtMS45ODQ1NjYsMCAtMi45NzY4NDEsMC41NTgxNiAtMy45NjkxMjIsMS4xMTYzMTIgbCAtMi4zODE0NjcsMS43ODYxMDcgYyAtMC45OTIyOCwwLjU1ODE1MSAtMS45ODQ1NTYsMS4xMTYzMTEgLTMuOTY5MTExLDEuMTE2MzExIGggLTcuMTQ0NDAzIGMgLTEuOTg0NTcsMCAtMi45NzY4NDEsLTAuNTU4MTYgLTMuOTY5MTEyLC0xLjExNjMxMSBsIC0yLjM4MTQ2NywtMS43ODYxMDcgYyAtMC45OTIyOTIsLTAuNTU4MTUyIC0xLjk4NDU3MiwtMS4xMTYzMTIgLTMuOTY5MTE4LC0xLjExNjMxMiBoIC01Ljc1NTIyNCBjIC0zLjI4ODExNCwwIC01Ljk1MzY2NywyLjY2NTU0OCAtNS45NTM2NjcsNS45NTM2NzMgdiA0My40MjY2OTQgYyAwLDMuMjg4MTYgMi42NjU1NTMsNS45NTM2NSA1Ljk1MzY2Nyw1Ljk1MzY1IGggNS43NTUyMjQgYyAxLjk4NDU0NiwwIDIuOTc2ODI2LDAuNTU4MTcgMy45NjkxMTgsMS4xMTYyNyBsIDIuMzgxNDY3LDEuNzg1OTcgYyAwLjk5MjI3LDAuNTU4MDYgMS45ODQ1NDEsMS4xMTYyNiAzLjk2OTExMSwxLjExNjI2IGggNy4xNDQ0MDMgYyAxLjk4NDU1NiwwIDIuOTc2ODMyLC0wLjU1ODIgMy45NjkxMTEsLTEuMTE2MjYgbCAyLjM4MTQ2OCwtMS43ODU5NyBjIDAuOTkyMjgsLTAuNTU4MSAxLjk4NDU1NCwtMS4xMTYyNyAzLjk2OTEyMSwtMS4xMTYyNyBoIDg4LjMyOTkzNCBjIDMuMjg4MTEsMCA1Ljk1MzYyLDIuNjY1NDkgNS45NTM2Miw1Ljk1MzU3IHYgMTMuNDk1MTEgYyAwLDMuMjg4MTcgLTIuNjY1NTEsNS45NTM2MyAtNS45NTM2Miw1Ljk1MzYzIEggNzAuNzYzMzQ2IDY3LjUzODQ0MyBjIC0xLjk4NDU2NCwwIC0yLjk3Njg0NywwLjU1ODE4IC0zLjk2OTExNSwxLjExNjI3IGwgLTIuMzgxNDcxLDEuNzg2IGMgLTAuOTkyMjcxLDAuNTU4MDkgLTEuOTg0NTYzLDEuMTE2MjggLTMuOTY5MTE1LDEuMTE2MjggaCAtNy4xNDQ0MDMgYyAtMS45ODQ1NjMsMCAtMi45NzY4NDEsLTAuNTU4MTkgLTMuOTY5MTE2LC0xLjExNjI4IGwgLTIuMzgxNDY3LC0xLjc4NiBjIC0wLjk5MjI3NSwtMC41NTgwOSAtMS45ODQ1NjEsLTEuMTE2MjcgLTMuOTY5MTEzLC0xLjExNjI3IGggLTYuMzAwOTcyIGMgLTMuMjg4MTM1LDAgLTUuOTUzNjc0LC0yLjY2NTQ2IC01Ljk1MzY3NCwtNS45NTM2MyB6IgogICAgIGlkPSJwYXRoMS05IgogICAgIHN0eWxlPSJmaWxsOiM4NmViZWI7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjA7c3Ryb2tlLWRhc2hhcnJheTpub25lIiAvPgogIDxwYXRoCiAgICAgc3R5bGU9ImZvbnQtc3R5bGU6aXRhbGljO2ZvbnQtd2VpZ2h0OmJvbGQ7Zm9udC1zaXplOjEyMS41NjVweDtmb250LWZhbWlseTpDb25zdGFudGlhOy1pbmtzY2FwZS1mb250LXNwZWNpZmljYXRpb246J0NvbnN0YW50aWEgQm9sZCBJdGFsaWMnO2ZpbGw6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW9wYWNpdHk6MC4xNDkwMjtwYWludC1vcmRlcjpzdHJva2UgZmlsbCBtYXJrZXJzIgogICAgIGQ9Im0gOTUuODc5NTkzLDE1MS45OTU0IC0xNC4zOTY3NSwxLjQ3MTIgUSA3OS4zODExMjgsMTM3LjA3MzIzIDc0LjMzNzAxMSwxMDguNDg5OSA2OS4yOTI4OTIsNzkuOTA2NTU5IDY1LjI5OTYzNCw2OC42NjIzODMgNjQuNjY5MTE5LDY2Ljk4MTAxIDYzLjgyODQzMyw2NS43MTk5ODEgNjIuOTg3NzQ4LDY0LjQ1ODk1MiA2MS4yMDEyODksNjMuNjE4MjY2IDU5LjUxOTkxOCw2Mi42NzI0OTUgNTYuMzY3MzQ1LDYyLjI1MjE1MSA1My4zMTk4NTcsNjEuNzI2NzIzIDQ4LjA2NTU3LDYxLjcyNjcyMyBsIDAuNjMwNTE0LC00LjgzMzk0NSBxIDE4LjcwNTI2NSwtNC44MzM5NDUgMjcuODQ3NzI4LC00LjgzMzk0NSA2LjMwNTE0NiwwIDkuOTgzMTQ4LDEuNTc2Mjg3IDMuNjc4MDAyLDEuNTc2Mjg1IDUuNDY0NDU5LDUuNTY5NTQ1IDAuOTQ1NzczLDIuMjA2ODAxIDEuOTk2NjMxLDYuMDk0OTc0IDEuMTU1OTQzLDMuNzgzMDg4IDIuMjA2OCw4LjUxMTk0NyAxLjE1NTk0NCw0LjcyODg2IDIuMjA2ODAxLDEwLjA4ODIzMyAxLjA1MDg1OSw1LjI1NDI4OSAxLjk5NjYyOSwxMC4yOTg0MDkgMC45NDU3Nyw1LjA0NDExOSAxLjY4MTM4LDkuNTYyODEyIDAuNzM1NTksNC41MTg2OCAxLjE1NTkzLDcuNzc2MzUgbCAxLjM2NjEzLDEyLjE4OTkzIHEgOS44NzgwNSwtMTQuMjkxNjUgMTUuNzYyODUsLTMwLjI2NDY4MyA1Ljk4OTg5LC0xNi4wNzgxMzUgNS45ODk4OSwtMzQuMjU3OTcyIDcuODgxNDQsLTEuNzg2NDU5IDE0LjkyMjE5LC0zLjY3ODAwMiA3LjE0NTgxLC0xLjk5NjYyOSAxMy43NjYyMiwtMy45OTMyNiBsIDEuODkxNTYsMS4xNTU5NDIgcSAtMC4xMDUxNiw3LjE0NTgzMiAtMy4zNjI3NiwxNS45NzMwMzcgLTMuMjU3NjUsOC44MjcyMDMgLTguNTExOTUsMTguMjg0OTIxIC01LjI1NDI3LDkuNDU3NzE0IC0xMS44NzQ2OCwxOS4wMjA1MzcgLTYuNTE1MzIsOS41NjI4MSAtMTMuMjQwODEsMTguMTc5ODQgLTYuNzI1NSw4LjYxNzAyIC0xMy4xMzU3MiwxNS44Njc5NCAtNi4zMDUxNCw3LjI1MDkzIC0xMC45Mjg5MTcsMTEuOTc5NzggeiIKICAgICBpZD0idGV4dDEiCiAgICAgYXJpYS1sYWJlbD0idiIgLz4KPC9zdmc+CjwhLS1yb3RhdGlvbkNlbnRlcjoxMDIuNToxMDIuNS0tPgoK";
  const BLOCK_ICON =
    "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgdmVyc2lvbj0iMS4xIgogICB3aWR0aD0iMTE3LjMzMzMzIgogICBoZWlnaHQ9IjExNy4zMzMzMyIKICAgdmlld0JveD0iMCAwIDExNy4zMzMzMyAxMTcuMzMzMzMiCiAgIGlkPSJzdmcxNCIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcwogICAgIGlkPSJkZWZzMTQiIC8+CiAgPHBhdGgKICAgICBjbGFzcz0iYmxvY2tseVBhdGggYmxvY2tseUJsb2NrQmFja2dyb3VuZCIKICAgICBzdHJva2U9IiNjZjhiMTciCiAgICAgZmlsbD0iI2ZmYWIxOSIKICAgICBmaWxsLW9wYWNpdHk9IjEiCiAgICAgZD0ibSA1LjAwMDAwMDMsMTguOTcwODUxIGMgMCwtMi4zNTI4NCAxLjkwNzMzODYsLTQuMjYwMTgzIDQuMjYwMTgyNiwtNC4yNjAxODMgaCA0LjI2MDE4MjEgYyAxLjQyMDA2MiwwIDIuMTMwMDg4LDAuMzk5Mzk2IDIuODQwMTIyLDAuNzk4NzgzIGwgMS43MDQwNzMsMS4yNzgwNjMgYyAwLjcxMDAzNywwLjM5OTM3NyAxLjQyMDA2MiwwLjc5ODc4MiAyLjg0MDEyMywwLjc5ODc4MiBoIDUuMTEyMjE5IGMgMS40MjAwNjEsMCAyLjEzMDA4NywtMC4zOTk0MDUgMi44NDAxMjEsLTAuNzk4NzgyIGwgMS43MDQwNzMsLTEuMjc4MDYzIGMgMC43MTAwMzUsLTAuMzk5Mzg3IDEuNDIwMDY0LC0wLjc5ODc4MyAyLjg0MDEyMiwtMC43OTg3ODMgaCA3NC42NzE5NzIgYyAyLjM1MjgyLDAgNC4yNjAxNCwxLjkwNzM0MyA0LjI2MDE0LDQuMjYwMTgzIHYgMTguNzQ0ODA0IGMgMCwyLjM1MjgzNiAtMS45MDczMiw0LjI2MDE4MyAtNC4yNjAxNCw0LjI2MDE4MyBIIDQ3LjE3NTgwOCA0NC44NjgyMTUgYyAtMS40MjAwNjgsMCAtMi4xMzAwOTUsMC4zOTkzOTUgLTIuODQwMTI4LDAuNzk4Nzg0IGwgLTEuNzA0MDcxLDEuMjc4MDU5IGMgLTAuNzEwMDMyLDAuMzk5Mzg3IC0xLjQyMDA2LDAuNzk4NzgyIC0yLjg0MDEyLDAuNzk4NzgyIGggLTUuMTEyMjE3IGMgLTEuNDIwMDcsMCAtMi4xMzAwOTUsLTAuMzk5Mzk1IC0yLjg0MDEyLC0wLjc5ODc4MiBsIC0xLjcwNDA3MywtMS4yNzgwNTkgYyAtMC43MTAwNCwtMC4zOTkzODkgLTEuNDIwMDcxLC0wLjc5ODc4NCAtMi44NDAxMjQsLTAuNzk4Nzg0IEggMjAuODY5MTggYyAtMi4zNTI4MjksMCAtNC4yNjAxOCwxLjkwNzM0OCAtNC4yNjAxOCw0LjI2MDE4NSB2IDMxLjA3NDIxNSBjIDAsMi4zNTI4NjEgMS45MDczNTEsNC4yNjAxNjcgNC4yNjAxOCw0LjI2MDE2NyBoIDQuMTE4MTgyIGMgMS40MjAwNTMsMCAyLjEzMDA4NCwwLjM5OTQwMiAyLjg0MDEyNCwwLjc5ODc1MyBsIDEuNzA0MDczLDEuMjc3OTYxIGMgMC43MTAwMjQsMC4zOTkzMjMgMS40MjAwNDksMC43OTg3NDYgMi44NDAxMTksMC43OTg3NDYgaCA1LjExMjIxNyBjIDEuNDIwMDYxLDAgMi4xMzAwODksLTAuMzk5NDIzIDIuODQwMTIsLTAuNzk4NzQ2IGwgMS43MDQwNzIsLTEuMjc3OTYxIGMgMC43MTAwMzIsLTAuMzk5MzUxIDEuNDIwMDYsLTAuNzk4NzUzIDIuODQwMTI3LC0wLjc5ODc1MyBoIDYzLjIwNDk3NiBjIDIuMzUyODIsMCA0LjI2MDE0LDEuOTA3MzA2IDQuMjYwMTQsNC4yNjAxMSB2IDkuNjU2NTAyIGMgMCwyLjM1Mjg2MSAtMS45MDczMiw0LjI2MDE1MiAtNC4yNjAxNCw0LjI2MDE1MiBIIDM1Ljk1NzMyOSAzMy42NDk3MzIgYyAtMS40MjAwNjYsMCAtMi4xMzAwOTksMC4zOTk0MDEgLTIuODQwMTIzLDAuNzk4NzUxIGwgLTEuNzA0MDc1LDEuMjc3OTggYyAtMC43MTAwMjUsMC4zOTkzNCAtMS40MjAwNjUsMC43OTg3NiAtMi44NDAxMjIsMC43OTg3NiBoIC01LjExMjIxNyBjIC0xLjQyMDA2NSwwIC0yLjEzMDA5NSwtMC4zOTk0MiAtMi44NDAxMjMsLTAuNzk4NzYgTCAxNi42MDksMTAwLjU0NTkyIGMgLTAuNzEwMDI4LC0wLjM5OTM1IC0xLjQyMDA2NCwtMC43OTg3NTEgLTIuODQwMTIxLC0wLjc5ODc1MSBIIDkuMjYwMTgyOSBjIC0yLjM1Mjg0MzEsMCAtNC4yNjAxODQyLC0xLjkwNzI5MSAtNC4yNjAxODQyLC00LjI2MDE1MiB6IgogICAgIGlkPSJwYXRoMS05LTkiCiAgICAgc3R5bGU9ImZpbGw6IzRhODM4MztmaWxsLW9wYWNpdHk6MTtzdHJva2U6IzAwMDAwMDtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjAuMTQ5MDE5NjE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7cGFpbnQtb3JkZXI6c3Ryb2tlIGZpbGwgbWFya2VycyIgLz4KICA8cGF0aAogICAgIHN0eWxlPSJmb250LXN0eWxlOml0YWxpYztmb250LXdlaWdodDpib2xkO2ZvbnQtc2l6ZToxMjEuNTY1cHg7Zm9udC1mYW1pbHk6Q29uc3RhbnRpYTstaW5rc2NhcGUtZm9udC1zcGVjaWZpY2F0aW9uOidDb25zdGFudGlhIEJvbGQgSXRhbGljJztmaWxsOiNmZmZmZmY7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2Utb3BhY2l0eTowLjE0OTAxOTYxO3BhaW50LW9yZGVyOnN0cm9rZSBmaWxsIG1hcmtlcnM7c3Ryb2tlOiMwMDAwMDA7c3Ryb2tlLWRhc2hhcnJheTpub25lIgogICAgIGQ9Ik0gNTMuOTI5Mzk5LDk0LjA4MzM3MyA0My42Mjc3MjUsOTUuMTM2MDk2IFEgNDIuMTIzODMxLDgzLjQwNTczMyAzOC41MTQ0ODUsNjIuOTUyNzcgMzQuOTA1MTM4LDQyLjQ5OTgwMSAzMi4wNDc3MzksMzQuNDUzOTY5IDMxLjU5NjU3MSwzMy4yNTA4NTIgMzAuOTk1MDE0LDMyLjM0ODUxNiAzMC4zOTM0NTcsMzEuNDQ2MTggMjkuMTE1MTQ2LDMwLjg0NDYyMiAyNy45MTIwMzEsMzAuMTY3ODcxIDI1LjY1NjE5MSwyOS44NjcwOTEgMjMuNDc1NTQ0LDI5LjQ5MTExOSAxOS43MTU4MDksMjkuNDkxMTE5IGwgMC40NTExNjgsLTMuNDU4OTU3IHEgMTMuMzg0NjU3LC0zLjQ1ODk1NiAxOS45MjY1OTcsLTMuNDU4OTU2IDQuNTExNjgyLDAgNy4xNDM0OTcsMS4xMjc5MjEgMi42MzE4MTUsMS4xMjc5MiAzLjkxMDEyNCwzLjk4NTMxOCAwLjY3Njc1MywxLjU3OTA4OSAxLjQyODcwMSw0LjM2MTI5MyAwLjgyNzE0MSwyLjcwNzAxIDEuNTc5MDg3LDYuMDkwNzcxIDAuODI3MTQzLDMuMzgzNzYyIDEuNTc5MDg5LDcuMjE4NjkxIDAuNzUxOTQ4LDMuNzU5NzM3IDEuNDI4Njk5LDcuMzY5MDg1IDAuNjc2NzUxLDMuNjA5MzQ3IDEuMjAzMTIxLDYuODQyNzIzIDAuNTI2MzU1LDMuMjMzMzY2IDAuODI3MTMyLDUuNTY0NDEgbCAwLjk3NzU0Miw4LjcyMjU3MiBRIDY3LjIzODg1OSw2My42Mjk1MjEgNzEuNDQ5NzYxLDUyLjE5OTkyOCA3NS43MzU4Niw0MC42OTUxMjkgNzUuNzM1ODYsMjcuNjg2NDQ1IHEgNS42Mzk2MDgsLTEuMjc4MzEgMTAuNjc3NjU2LC0yLjYzMTgxNCA1LjExMzIyNywtMS40Mjg2OTkgOS44NTA0OTEsLTIuODU3NCBsIDEuMzUzNTE2LDAuODI3MTQyIHEgLTAuMDc1MjUsNS4xMTMyMzkgLTIuNDA2MjQyLDExLjQyOTU5NSAtMi4zMzEwMjIsNi4zMTYzNTQgLTYuMDkwNzY2LDEzLjA4Mzg3NiAtMy43NTk3MjQsNi43Njc1MiAtOC40OTY5OTUsMTMuNjEwMjUyIC00LjY2MjA3NCw2Ljg0MjcyMiAtOS40NzQ1MzUsMTMuMDA4Njg2IC00LjgxMjQ3LDYuMTY1OTU5IC05LjM5OTMzOCwxMS4zNTQzOTUgLTQuNTExNjc4LDUuMTg4NDQzIC03LjgyMDI0OCw4LjU3MjE5NiB6IgogICAgIGlkPSJ0ZXh0MSIKICAgICBhcmlhLWxhYmVsPSJ2IiAvPgo8L3N2Zz4KPCEtLXJvdGF0aW9uQ2VudGVyOjU4LjY2NjY2NjY2NjY2NjY2OjU4LjY2NjY2NjY2NjY2NjY2LS0+Cgo=";

  const SCOPE_PROP_SMBL = Symbol("Den4ik12ScopedVariables.property.scope");
  const COMPAT_SCOPE_PROP_SMBL = Symbol("Den4ik12ScopedVariables.property.compatScope");
  const STACK_OPTIONS_SMBL = Symbol("Den4ik12ScopedVariables.stackOptions");

  class ScopedVariables {
    static exports = { COMPAT_SCOPE_PROP_SMBL, STACK_OPTIONS_SMBL };

    getInfo() {
      return {
        id: EXT_ID,
        name: Scratch.translate("Scoped Variables"),
        menuIconURI: EXT_ICON,
        blockIconURI: BLOCK_ICON,
        color1: "#6cbebe",
        color2: "#5ea5a5",
        color3: "#4a8383",
        blocks: [
          {
            opcode: "get",
            blockType: Scratch.BlockType.REPORTER,
            allowDropAnywhere: true,
            text: Scratch.translate("var [VAR_NAME]"),
            arguments: {
              VAR_NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: Scratch.translate("variable"),
              },
            },
          },
          {
            opcode: "isDefined",
            blockType: Scratch.BlockType.BOOLEAN,
            text: Scratch.translate("var [VAR_NAME] defined in [SCOPES_LEVEL]?"),
            arguments: {
              VAR_NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: Scratch.translate("variable"),
              },
              SCOPES_LEVEL: {
                menu: "SCOPES_LEVEL",
              },
            },
          },
          {
            opcode: "listOfDefined",
            blockType: Scratch.BlockType.ARRAY,
            disableMonitor: true,
            text: Scratch.translate("defined vars in [SCOPES_RANGE]"),
            arguments: {
              SCOPES_RANGE: {
                menu: "SCOPES_RANGE",
              },
            },
          },
          {
            opcode: "depth",
            blockType: Scratch.BlockType.REPORTER,
            disableMonitor: true,
            text: Scratch.translate("scope depth"),
          },
          "---",
          {
            opcode: "initOrSet",
            blockType: Scratch.BlockType.REPORTER,
            allowDropAnywhere: true,
            dualBlock: true,
            text: Scratch.translate("[ACTION] var [VAR_NAME] to [VALUE]"),
            arguments: {
              ACTION: {
                menu: "ACTION",
              },
              VAR_NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: Scratch.translate("variable"),
              },
              VALUE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "change",
            blockType: Scratch.BlockType.REPORTER,
            allowDropAnywhere: true,
            dualBlock: true,
            text: Scratch.translate("change var [VAR_NAME] by [NUMBER]"),
            arguments: {
              VAR_NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: Scratch.translate("variable"),
              },
              NUMBER: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 1,
              },
            },
          },
          {
            opcode: "delete",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate("delete var [VAR_NAME] in [SCOPES_LEVEL]"),
            arguments: {
              VAR_NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: Scratch.translate("variable"),
              },
              SCOPES_LEVEL: {
                menu: "SCOPES_LEVEL",
              },
            },
          },
          "---",
          {
            opcode: "forEach",
            blockType: Scratch.BlockType.LOOP,
            text: Scratch.translate("for each in [COUNT] [ACTION] var [VAR_NAME]"),
            arguments: {
              COUNT: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 10,
              },
              ACTION: {
                menu: "ACTION",
              },
              VAR_NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: Scratch.translate("variable"),
              },
            },
          },
          {
            opcode: "newScope",
            blockType: Scratch.BlockType.CONDITIONAL,
            text: Scratch.translate("new scope"),
          },
          {
            opcode: "initInNewScopeAndReturn",
            blockType: Scratch.BlockType.REPORTER,
            allowDropAnywhere: true,
            branchCount: 1,
            text: [
              Scratch.translate("init var [VAR_NAME] to [VALUE] in"),
              Scratch.translate("and return"),
            ],
            arguments: {
              VAR_NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: Scratch.translate("variable"),
              },
              VALUE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 0,
              },
            },
          },
        ],
        menus: {
          ACTION: {
            acceptReporters: false,
            items: [
              {
                text: Scratch.translate("init"),
                value: "init",
              },
              {
                text: Scratch.translate("set"),
                value: "set",
              },
            ],
          },
          SCOPES_LEVEL: {
            acceptReporters: false,
            items: [
              {
                text: Scratch.translate("this scope"),
                value: "this scope",
              },
              {
                text: Scratch.translate("peek possible scope"),
                value: "peek possible scope",
              },
            ],
          },
          SCOPES_RANGE: {
            acceptReporters: false,
            items: [
              {
                text: Scratch.translate("this scope"),
                value: "this scope",
              },
              {
                text: Scratch.translate("all scopes"),
                value: "all scopes",
              },
            ],
          },
        },
      };
    }

    getCompileInfo ({
      IntermediateStackBlock,
      IntermediateInput,
      InputType,
      Frame,
    }) {
      const opcodes = {
        GET: `${EXT_ID}.get`,
        IS_DEFINED: `${EXT_ID}.isDefined`,
        LIST_OF_DEFINED: `${EXT_ID}.listOfDefined`,
        DEPTH: `${EXT_ID}.depth`,
        INIT_OR_SET: `${EXT_ID}.initOrSet`,
        CHANGE: `${EXT_ID}.change`,
        DELETE: `${EXT_ID}.delete`,
        FOR_EACH: `${EXT_ID}.forEach`,
        NEW_SCOPE: `${EXT_ID}.newScope`,
        INIT_IN_NEW_SCOPE_AND_RETURN: `${EXT_ID}.initInNewScopeAndReturn`,
      };

      // Dual Generators
      const generateFromList = (inline, gen, list) => inline
        ? `(${gen.createFunctionCall({}, () => list, false)})`
        : (list.forEach((line) => (gen.source += line + "\n")), true);
      const generateInitOrSetBlock = (inline, gen, node) => {
        const { action, varName, value } = node;
        if (action === "init") {
          return inline
            ? `(_${EXT_ID}.vars[${gen.descendInput(varName)}] = ${gen.descendInput(value)})`
            : (gen.source += `_${EXT_ID}.vars[${gen.descendInput(varName)}] = ${gen.descendInput(value)};\n`, true);
        } else if (action === "set") {
          const api = gen.localVariables.next();
          return generateFromList(inline, gen, [
            `const ${api} = ${this._getScopedVariableApi(gen, varName)};`,
            inline
              ? `return ${api} ? ${api}[1](${gen.descendInput(value)}) : "";`
              : `if (${api}) ${api}[1](${gen.descendInput(value)});`,
          ]);
        } else {
          return inline ? '""' : true;
        }
      };
      const generateChangeBlock = (inline, gen, node) => {
        const number = node.number;
        const api = gen.localVariables.next();
        return generateFromList(inline, gen, [
          `const ${api} = ${this._getScopedVariableApi(gen, node.varName)};`,
          inline
            ? `return ${api} ? ${api}[1](${api}[0] + ${gen.descendInput(number)}) : 0;`
            : `if (${api}) ${api}[1](${api}[0] + ${gen.descendInput(number)});`,
        ]);
      };

      return {
        ir: {
          command: (gen, block) => {
            switch (block.opcode) {
              case `${EXT_ID}_initOrSet`:
                return new IntermediateStackBlock(opcodes.INIT_OR_SET, {
                  action: block.fields.ACTION.value,
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  value: gen.descendInputOfBlock(block, "VALUE"),
                });
              case `${EXT_ID}_change`:
                return new IntermediateStackBlock(opcodes.CHANGE, {
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  number: gen.descendInputOfBlock(block, "NUMBER").toType(InputType.NUMBER),
                });
              case `${EXT_ID}_delete`:
                return new IntermediateStackBlock(opcodes.DELETE, {
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  scopesLevel: block.fields.SCOPES_LEVEL.value,
                });
              case `${EXT_ID}_forEach`:
                return new IntermediateStackBlock(opcodes.FOR_EACH, {
                  count: gen.descendInputOfBlock(block, "COUNT").toType(InputType.NUMBER),
                  action: block.fields.ACTION.value,
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  do: gen.descendSubstack(block, "SUBSTACK"),
                }, gen.analyzeLoop());
              case `${EXT_ID}_newScope`:
                return new IntermediateStackBlock(opcodes.NEW_SCOPE, {
                  do: gen.descendSubstack(block, "SUBSTACK"),
                });
            }
          },
          reporter: (gen, block) => {
            switch (block.opcode) {
              case `${EXT_ID}_get`:
                return new IntermediateInput(opcodes.GET, InputType.ANY, {
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                });
              case `${EXT_ID}_isDefined`:
                return new IntermediateInput(opcodes.IS_DEFINED, InputType.BOOLEAN, {
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  scopesLevel: block.fields.SCOPES_LEVEL.value,
                });
              case `${EXT_ID}_listOfDefined`:
                return new IntermediateInput(opcodes.LIST_OF_DEFINED, InputType.ARRAY, {
                  scopesRange: block.fields.SCOPES_RANGE.value,
                });
              case `${EXT_ID}_depth`:
                return new IntermediateInput(opcodes.DEPTH, InputType.NUMBER_POS_INT);
              case `${EXT_ID}_initOrSet`:
                return new IntermediateInput(opcodes.INIT_OR_SET, InputType.ANY, {
                  action: block.fields.ACTION.value,
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  value: gen.descendInputOfBlock(block, "VALUE"),
                });
              case `${EXT_ID}_change`:
                return new IntermediateInput(opcodes.CHANGE, InputType.NUMBER, {
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  number: gen.descendInputOfBlock(block, "NUMBER").toType(InputType.NUMBER),
                });
              case `${EXT_ID}_initInNewScopeAndReturn`:
                return new IntermediateInput(opcodes.INIT_IN_NEW_SCOPE_AND_RETURN, InputType.ANY, {
                  varName: gen.descendInputOfBlock(block, "VAR_NAME").toType(InputType.STRING),
                  value: gen.descendInputOfBlock(block, "VALUE"),
                  do: gen.descendSubstack(block, "SUBSTACK"),
                });
            }
          },
        },
        js: {
          scriptStart: (gen) => {
            gen.source += `const _${EXT_ID} = ${this._getCompatScope(gen)};\n`;
          },
          stackStart: (gen, _, __, options) => {
            const extOptions = options[STACK_OPTIONS_SMBL];
            gen.source +=
              `${this._getCompatScope(gen)} = {vars: Object.create(null), parent: _${EXT_ID}, depth: (_${EXT_ID}?.depth || 0) + 1};\n`;
            gen.source += "{\n";
              gen.source += `const _${EXT_ID} = ${this._getCompatScope(gen)};\n`;
            if (extOptions?.initVariables) {
              for (const [varNameRef, valueRef] of extOptions.initVariables) {
                  gen.source += `_${EXT_ID}.vars[${varNameRef}] = ${valueRef};\n`;
              }
            }
          },
          stackEnd: (gen, _, __, options) => {
            const extOptions = options[STACK_OPTIONS_SMBL];
            if (extOptions?.returnVariable) {
              const returned = gen.localVariables.next();
              gen.source +=
                `const ${returned} = ${extOptions.returnVariable} in _${EXT_ID}.vars ? _${EXT_ID}.vars[${extOptions.returnVariable}] : "";\n`;
              gen.source += `_${EXT_ID}.parent.returned = ${returned};\n`;
            }
            gen.source += "}\n"
            gen.source += `${this._getCompatScope(gen)} = _${EXT_ID};\n`;
          },
          command: (gen, block, node) => {
            switch (block.opcode) {
              case opcodes.INIT_OR_SET:
                return generateInitOrSetBlock(false, gen, node);
              case opcodes.CHANGE:
                return generateChangeBlock(false, gen, node);
              case opcodes.DELETE: {
                const { scopesLevel, varName } = node;
                if (scopesLevel === "this scope") {
                  gen.source += `delete _${EXT_ID}.vars[${gen.descendInput(varName)}];\n`;
                } else if (scopesLevel === "peek possible scope") {
                  const scope = gen.localVariables.next();
                  gen.source += `for (let ${scope} = _${EXT_ID}; ${scope}; ${scope} = ${scope}.parent) {\n`;
                  gen.source += `  if (var in ${scope}) {\n`;
                  gen.source += `    delete ${scope}[${gen.descendInput(varName)}];\n`;
                  gen.source += "    break;\n";
                  gen.source += "  }\n";
                  gen.source += "}\n";
                }
                return true;
              }
              case opcodes.FOR_EACH: {
                const action = node.action;
                if (action !== "init" && action !== "set") return true;
                const { count, varName, do: do_ } = node;
                const varNameRef = gen.localVariables.next();
                const index = gen.localVariables.next();
                gen.source += `const ${varNameRef} = ${gen.descendInput(varName)};\n`;
                gen.source += `let ${index} = 0;\n`;
                gen.source += `while (${index} < ${gen.descendInput(count)}) {\n`;
                gen.source += `${index}++;\n`;
                if (action === "init") {
                  gen.descendStack(do_, new Frame(true), { [STACK_OPTIONS_SMBL]: {
                    initVariables: [[varNameRef, index]],
                  } });
                } else {
                  gen.source += `${this._getScopedVariableApi(gen, varNameRef)}[1](${index});\n`;
                  gen.descendStack(do_, new Frame(true));
                }
                gen.yieldLoop();
                gen.source += "}\n";
                return true;
              }
              case opcodes.NEW_SCOPE:
                gen.source += "{\n";
                gen.descendStack(node.do, new Frame(false));
                gen.source += "}\n";
                return true;
            }
          },
          reporter: (gen, block, node) => {
            switch (block.opcode) {
              case opcodes.GET:
                gen.usesTemporaryLocal = true;
                return `(t = ${this._getScopedVariableApi(gen, node.varName)}, t ? t[0] : "")`;
              case opcodes.IS_DEFINED: {
                const { scopesLevel, varName } = node;
                if (scopesLevel === "this scope") {
                  return `(${gen.descendInput(varName)} in _${EXT_ID}.vars)`;
                } else if (scopesLevel === "peek possible scope") {
                  return `!!${this._getScopedVariableApi(gen, varName)}`;
                }
              }
              case opcodes.LIST_OF_DEFINED: {
                const scopesRange = node.scopesRange;
                if (scopesRange === "this scope") {
                  return `(new globalState.NormalArray(Object.keys(_${EXT_ID}.vars)))`;
                } else if (scopesRange === "all scopes") {
                  const call = gen.createFunctionCall({}, () => [
                    "const vars = new Set();",
                    `for (let scope = _${EXT_ID}; scope; scope = scope.parent) {`,
                    "  for (const var_ in scope.vars) {vars.add(var_);}",
                    "}",
                    "return new globalState.NormalArray(Array.from(vars));",
                  ]);
                  return `(${call})`;
                }
              }
              case opcodes.DEPTH:
                return `_${EXT_ID}.depth`;
              case opcodes.INIT_OR_SET:
                return generateInitOrSetBlock(true, gen, node);
              case opcodes.CHANGE:
                return generateChangeBlock(true, gen, node);
              case opcodes.INIT_IN_NEW_SCOPE_AND_RETURN: {
                const call = gen.createFunctionCall(
                  { varName: gen.descendInput(node.varName), value: gen.descendInput(node.value) },
                  ({ varName, value }) => [
                    gen.descendStackInline(node.do, new Frame(false), { [STACK_OPTIONS_SMBL]: {
                      initVariables: [[varName, value]],
                      returnVariable: varName,
                    } }),
                    `return _${EXT_ID}.returned;`,
                  ],
                  false,
                );
                return `(${call})`;
              }
            }
          },
        }
      };
    }

    // Compiler Utilities
    _getCompatScope(gen) {
      return `thread[${gen.evaluateOnce(`runtime.ext_${EXT_ID}.constructor.exports.COMPAT_SCOPE_PROP_SMBL`)}]`;
    }

    _getScopedVariableApi(gen, varName) {
      const func = gen.evaluateOnce(
        "(scope, var_) => {" +
        "do {" +
        "if (var_ in scope.vars) return [scope.vars[var_], (v) => (scope.vars[var_] = v)];" +
        "} while ((scope = scope.parent))" +
        "}",
      );
      return `${func}(_${EXT_ID}, ${gen.descendInput(varName)})`;
    };

    // Utilities
    _getScopeOfFrame(frame) {
      if (!(SCOPE_PROP_SMBL in frame)) frame[SCOPE_PROP_SMBL] = Object.create(null);
      return frame[SCOPE_PROP_SMBL];
    }

    _getScopeOfPeekFrame(util) {
      return this._getScopeOfFrame(util.thread.peekStackFrame());
    }

    _forScopedVariable(util, varName, failValue, clbk) {
      for (const frame of util.thread.stackFrames.toReversed()) {
        const scope = this._getScopeOfFrame(frame);
        if (varName in scope) return clbk(scope[varName], (value) => (scope[varName] = value));
      }
      return failValue;
    }

    // Block Functions
    get(args, util) {
      const varName = Cast.toString(args.VAR_NAME);
      return this._forScopedVariable(util, varName, "", (value) => value);
    }

    isDefined(args, util) {
      const scopesLevel = args.SCOPES_LEVEL;
      const varName = Cast.toString(args.VAR_NAME);

      if (scopesLevel === "this scope") {
        return varName in this._getScopeOfPeekFrame(util);
      } else if (scopesLevel === "peek possible scope") {
        return this._forScopedVariable(util, varName, false, () => true);
      }

      return false;
    }

    listOfDefined(args, util) {
      const scopesRange = args.SCOPES_RANGE;

      if (scopesRange === "this scope") {
        return new NormalArray(Object.keys(this._getScopeOfPeekFrame(util)));
      } else if (scopesRange === "all scopes") {
        const setOfDefined = new Set();
        for (const frame of util.thread.stackFrames.toReversed()) {
          const scope = this._getScopeOfFrame(frame);
          Object.keys(scope).forEach((varName) => setOfDefined.add(varName));
        }
        return new NormalArray(Array.from(setOfDefined));
      }

      return new NormalArray();
    }

    depth(_, util) {
      return util.thread.stackFrames.length;
    }

    initOrSet(args, util) {
      const action = args.ACTION;
      const varName = Cast.toString(args.VAR_NAME);

      if (action === "init") {
        return this._getScopeOfPeekFrame(util)[varName] = args.VALUE;
      } else if (action === "set") {
        return this._forScopedVariable(util, varName, "", (_, setValue) => setValue(args.VALUE));
      }

      return "";
    }

    change(args, util) {
      const varName = Cast.toString(args.VAR_NAME);
      const number = Cast.toNumber(args.NUMBER);

      return this._forScopedVariable(
        util,
        varName,
        0,
        (value, setValue) => setValue(Cast.toNumber(value) + number),
      );
    }

    delete(args, util) {
      const scopesLevel = args.SCOPES_LEVEL;
      const varName = Cast.toString(args.VAR_NAME);

      if (scopesLevel === "this scope") {
        const scope = this._getScopeOfPeekFrame(util);
        delete scope[varName];
      } else if (scopesLevel === "peek possible scope") {
        for (const frame of util.thread.stackFrames.toReversed()) {
          const scope = this._getScopeOfFrame(frame);
          if (varName in scope) {
            delete scope[varName];
            break;
          }
        }
      }
    }

    forEach(args, util) {
      const action = args.ACTION;
      const varName = Cast.toString(args.VAR_NAME);
      const count = Cast.toNumber(args.COUNT);

      if (typeof util.stackFrame.index === "undefined") {
        util.stackFrame.index = 0;
      }

      if (action === "init" && util.stackFrame.index < count) {
          util.stackFrame.index++;
          util.startBranch(1, true);
          this._getScopeOfPeekFrame(util)[varName] = util.stackFrame.index;
      } else if (action === "set" && util.stackFrame.index < count) {
          util.stackFrame.index++;
          if (
            this._forScopedVariable(
              util,
              varName,
              null,
              (_, setValue) => setValue(util.stackFrame.index),
            ) === null
          ) return;
          util.startBranch(1, true);
      }
    }

    newScope() {
      return 1;
    }

    initInNewScopeAndReturn(args, util) {
      const executionCtx = util.stackFrame;
      if (typeof executionCtx.varName === "undefined") {
        const varName = Cast.toString(args.VAR_NAME);

        util.startBranch(1, true);
        const scope = this._getScopeOfPeekFrame(util);

        executionCtx.varName = varName;
        executionCtx.scope = scope;
        scope[varName] = args.VALUE;
      } else {
        return executionCtx.varName in executionCtx.scope
          ? executionCtx.scope[executionCtx.varName]
          : "";
      }
    }
  }
  const extension = new ScopedVariables();
  runtime[`ext_${EXT_ID}`] = extension;
  Scratch.extensions.register(extension);
})(Scratch);
