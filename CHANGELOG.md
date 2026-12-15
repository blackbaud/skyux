# Changelog


## [14.27.2](https://github.com/blackbaud/skyux/compare/14.27.1...14.27.2) (2026-12-15)


### Bug Fixes

* **components/text-editor:** update dompurify to 3.5.1 ([#5064](https://github.com/blackbaud/skyux/issues/5064)) ([169ebdd](https://github.com/blackbaud/skyux/commit/169ebdd1e8c2ad23c15c8c82e85e657cd3610d8a)), closes [AB#4216298](https://dev.azure.com/blackbaud/Products/_workitems/edit/4216298) [cypress-io/cypress#35195](https://github.com/cypress-io/cypress/issues/35195)

## [15.19.1](https://github.com/blackbaud/skyux/compare/15.19.0...15.19.1) (2026-12-11)

### Bug Fixes

* **components/code-examples:** modernize action bars & navbar examples for Angular 22 ([#5020](https://github.com/blackbaud/skyux/issues/5020)) ([ecaee11](https://github.com/blackbaud/skyux/commit/ecaee1198618a7b3efdebac8c7cd9f40632cdbde)), references [#5018](https://github.com/blackbaud/skyux/issues/5018) [#5019](https://github.com/blackbaud/skyux/issues/5019) [#4325](https://github.com/blackbaud/skyux/issues/4325) [#5017](https://github.com/blackbaud/skyux/issues/5017)
* **components/code-examples:** modernize layout: action button, back to top, inline delete & toolbar examples for Angular 22 ([#5018](https://github.com/blackbaud/skyux/issues/5018)) ([f1acae7](https://github.com/blackbaud/skyux/commit/f1acae76d538fa9aa3ed35a7df4b66dff784fe5a)), references [#5020](https://github.com/blackbaud/skyux/issues/5020) [#5019](https://github.com/blackbaud/skyux/issues/5019) [#4325](https://github.com/blackbaud/skyux/issues/4325)
* **components/code-examples:** modernize layout: box, card, description list, fluid grid, format & text expand examples for Angular 22 ([#5019](https://github.com/blackbaud/skyux/issues/5019)) ([53c0099](https://github.com/blackbaud/skyux/commit/53c00991f21aa9714fa7d7f8befec08192711ad7)), references [#5020](https://github.com/blackbaud/skyux/issues/5020) [#5018](https://github.com/blackbaud/skyux/issues/5018) [#4325](https://github.com/blackbaud/skyux/issues/4325)
* **components/code-examples:** modernize modals examples for Angular 22 ([#5012](https://github.com/blackbaud/skyux/issues/5012)) ([cb290fc](https://github.com/blackbaud/skyux/commit/cb290fcb01cd031e7fcde893a73a757f8e48a78d)), references [#5013](https://github.com/blackbaud/skyux/issues/5013) [#4325](https://github.com/blackbaud/skyux/issues/4325) [#guidance-changes](https://github.com/blackbaud/skyux/issues/guidance-changes) [#5017](https://github.com/blackbaud/skyux/issues/5017)

## [15.19.0](https://github.com/blackbaud/skyux/compare/15.18.0...15.19.0) (2026-12-09)

### Features

* **components/packages:** add schematic to convert Stache copy to clipboard to SKY UX copy to clipboard ([#5057](https://github.com/blackbaud/skyux/issues/5057)) ([0661963](https://github.com/blackbaud/skyux/commit/0661963e8c6fa12722adee50e57dc63200dcdbca))

### Bug Fixes

* **components/forms:** use clipboard icon and design wording in copy to clipboard ([#5060](https://github.com/blackbaud/skyux/issues/5060)) ([65da99e](https://github.com/blackbaud/skyux/commit/65da99e98b33d6a293c434a5221c1a813a68d247))

## [15.18.0](https://github.com/blackbaud/skyux/compare/15.17.0...15.18.0) (2026-12-08)

### Features

* require a label on code block and always show its header ([#5053](https://github.com/blackbaud/skyux/issues/5053)) ([e86ff1d](https://github.com/blackbaud/skyux/commit/e86ff1dcb1bb926fabaa021d2ccb674442f53416))

### Bug Fixes

* **components/forms:** check the selected radio in each radio group on first render ([#5055](https://github.com/blackbaud/skyux/issues/5055)) ([d0c7745](https://github.com/blackbaud/skyux/commit/d0c7745acd0824704a45297de9ce5901db153fcb))
* **components/modals:** restore host sibling aria-hidden after stacked modals close ([#5054](https://github.com/blackbaud/skyux/issues/5054)) ([1ab1979](https://github.com/blackbaud/skyux/commit/1ab1979730b90ed94d710005e1846e25407d79f8))
* **sdk/e2e-schematics:** retry the E2E Visual Review while step conclusions are unrecorded ([#5052](https://github.com/blackbaud/skyux/issues/5052)) ([a5c2499](https://github.com/blackbaud/skyux/commit/a5c24990f1a8bebdd2bed5e54029dfaef6b1db76))

## [15.17.0](https://github.com/blackbaud/skyux/compare/15.16.0...15.17.0) (2026-12-08)

### Features

* **components/forms:** add copy to clipboard button ([#4997](https://github.com/blackbaud/skyux/issues/4997)) ([7c21c2f](https://github.com/blackbaud/skyux/commit/7c21c2ff9bdf352ce38044a90b9bc3c55f8e2f6e))
* **components/popovers:** add `getPopoverType()` to the popover content harness ([#5045](https://github.com/blackbaud/skyux/issues/5045)) ([fc476b6](https://github.com/blackbaud/skyux/commit/fc476b6bdcbb53c7f5c0d4d7d132f0425dc90e2b))
* use copy to clipboard in code block ([#5043](https://github.com/blackbaud/skyux/issues/5043)) ([de591b5](https://github.com/blackbaud/skyux/commit/de591b5b1f4e26c16e17ec4ecd6dcb1c2f110abe))

### Bug Fixes

* **components/charts:** move value formatting from the value axis to the plot ([#5002](https://github.com/blackbaud/skyux/issues/5002)) ([a040df9](https://github.com/blackbaud/skyux/commit/a040df953b31b84883f9883eec9b542d65a7c025))
* **components/code-examples:** correct initial and option values in field group and radio examples ([#5007](https://github.com/blackbaud/skyux/issues/5007)) ([b71b83d](https://github.com/blackbaud/skyux/commit/b71b83d91d789be0c8ea491fa0653f1e464decbd)), references [#5006](https://github.com/blackbaud/skyux/issues/5006)
* **components/code-examples:** modernize lookup examples for Angular 22 ([#5017](https://github.com/blackbaud/skyux/issues/5017)) ([181da6b](https://github.com/blackbaud/skyux/commit/181da6bf1c9edb93612589a726fc6ca144b87d36)), references [#4942](https://github.com/blackbaud/skyux/issues/4942) [#4325](https://github.com/blackbaud/skyux/issues/4325)
* **components/code-examples:** modernize split view, flyout, tiles and popovers examples for Angular 22 ([#5013](https://github.com/blackbaud/skyux/issues/5013)) ([fd1d094](https://github.com/blackbaud/skyux/commit/fd1d0947f03de83dcb63e5087add245b28d28841)), references [#5012](https://github.com/blackbaud/skyux/issues/5012) [#4325](https://github.com/blackbaud/skyux/issues/4325)
* **components/colorpicker:** undeprecate the `initialColor` input and name the reset button after the field label ([#5003](https://github.com/blackbaud/skyux/issues/5003)) ([843920d](https://github.com/blackbaud/skyux/commit/843920d402989740178d621a0fc63407f196a573)), references [#4794](https://github.com/blackbaud/skyux/issues/4794)
* **components/datetime:** bundle moment locale data so the datepicker uses regional date formats with esbuild ([#4995](https://github.com/blackbaud/skyux/issues/4995)) ([e72f201](https://github.com/blackbaud/skyux/commit/e72f20174b3c318dbd514a6506b09a9a964b6d4a)), references [engineeringsystem/skyux-spa-payables#2389](https://github.com/engineeringsystem/skyux-spa-payables/issues/2389)
* **components/icon:** skip fetching the icon sprite when SKY_ICON_SVG_URL is empty ([#5034](https://github.com/blackbaud/skyux/issues/5034)) ([540207f](https://github.com/blackbaud/skyux/commit/540207f443a49bca154f37645bc839adb1966dd7))
* **components/lookup:** update OnPush parent views after an item is added in single select mode ([#5038](https://github.com/blackbaud/skyux/issues/5038)) ([df5c6e6](https://github.com/blackbaud/skyux/commit/df5c6e60e15a7ad3f53ec940b8a9e7f49540d6e2))
* **components/packages:** add missing SKY UX peer dependencies when converting Stache code components ([#5032](https://github.com/blackbaud/skyux/issues/5032)) ([a9a036b](https://github.com/blackbaud/skyux/commit/a9a036b57e798047bd54f26ac79be55ac159b95c))
* **components/popovers:** emit `popoverClosed` when a popover is closed before it finishes opening ([#5035](https://github.com/blackbaud/skyux/issues/5035)) ([f8a6ee1](https://github.com/blackbaud/skyux/commit/f8a6ee1ece96864a8257b229bbf19cfe4eef7ec0))
* reduce main-thread blocking when rendering long repeaters ([#5005](https://github.com/blackbaud/skyux/issues/5005)) ([b5a61a9](https://github.com/blackbaud/skyux/commit/b5a61a9affeb0cb8ca6f2bf057c308b124102d99))

## [15.16.0](https://github.com/blackbaud/skyux/compare/15.15.0...15.16.0) (2026-12-02)

### Features

* **components/charts:** add pie and donut chart components ([#4979](https://github.com/blackbaud/skyux/issues/4979)) ([80d9332](https://github.com/blackbaud/skyux/commit/80d933251b803d50bb012bcabb41a5a3fe363e2b)), references [#4584](https://github.com/blackbaud/skyux/issues/4584)
* **components/docs-tools:** use SkyCodeBlock for code snippets ([#4993](https://github.com/blackbaud/skyux/issues/4993)) ([b3af424](https://github.com/blackbaud/skyux/commit/b3af424fdccab0b3e71f994824a8992e79e47e64))
* **components/packages:** add schematic to convert Stache code block to SKY UX code block ([#4988](https://github.com/blackbaud/skyux/issues/4988)) ([de31be7](https://github.com/blackbaud/skyux/commit/de31be78402dbc0d5bb8fd5312d0e72b9bb59a55))
* **components/toast:** set the auto-close duration from the auto-dismiss duration design token ([#5001](https://github.com/blackbaud/skyux/issues/5001)) ([378e5e5](https://github.com/blackbaud/skyux/commit/378e5e5af4d9a0c5d8e059f8fc1dafafaf12bf54))

### Bug Fixes

* **components/charts:** redraw charts when web fonts finish loading ([#4992](https://github.com/blackbaud/skyux/issues/4992)) ([7e153d2](https://github.com/blackbaud/skyux/commit/7e153d235196f9ff5105cc5063a3c0e3821cd168)), references [#4979](https://github.com/blackbaud/skyux/issues/4979)
* **components/popovers:** remove the trigger's `aria-controls` when its popover is removed ([#4998](https://github.com/blackbaud/skyux/issues/4998)) ([60459e7](https://github.com/blackbaud/skyux/commit/60459e73ccce98c94e9fb4d73a8794f8a010fc1b))

## [15.15.0](https://github.com/blackbaud/skyux/compare/15.14.2...15.15.0) (2026-11-30)

### Features

* **components/charts:** add a time axis for line charts ([#4974](https://github.com/blackbaud/skyux/issues/4974)) ([bd327ff](https://github.com/blackbaud/skyux/commit/bd327ff809a5fc063d4048f3754aa60f5aa8278c))
* **components/charts:** add an emphasized input to line chart series ([#4983](https://github.com/blackbaud/skyux/issues/4983)) ([4fa9835](https://github.com/blackbaud/skyux/commit/4fa9835b86b2f0f1872daeda2ac1548a0edd89bf))
* **components/code:** add code block component ([#4973](https://github.com/blackbaud/skyux/issues/4973)) ([ef8bc8d](https://github.com/blackbaud/skyux/commit/ef8bc8d74f2c0ed92f66ca83e7b2f25f4d1ac032))

## [15.14.2](https://github.com/blackbaud/skyux/compare/15.14.1...15.14.2) (2026-11-20)

### Bug Fixes

* **components/charts:** stop clipping line chart points at the edge of the plot ([#4982](https://github.com/blackbaud/skyux/issues/4982)) ([b08b756](https://github.com/blackbaud/skyux/commit/b08b756b538aef4161323fce11fc912446adedfa))
* import `@angular-devkit` APIs from public entry points so schematics run on Angular 22.3 ([#4985](https://github.com/blackbaud/skyux/issues/4985)) ([642242d](https://github.com/blackbaud/skyux/commit/642242d851e2cfe2e232553307524f20c77c80e8))

## [15.14.1](https://github.com/blackbaud/skyux/compare/15.14.0...15.14.1) (2026-11-18)

### Bug Fixes

* **components/lookup:** caret is visible in multi-select lookups with selected tokens ([#4977](https://github.com/blackbaud/skyux/issues/4977)) ([5ccec88](https://github.com/blackbaud/skyux/commit/5ccec88ad5608d5682acd3a6ea65c860b6af59c8)), closes [#4976](https://github.com/blackbaud/skyux/issues/4976), references [#4909](https://github.com/blackbaud/skyux/issues/4909) [#4909](https://github.com/blackbaud/skyux/issues/4909)

## [15.14.0](https://github.com/blackbaud/skyux/compare/15.13.0...15.14.0) (2026-11-17)

### Features

* **components/packages:** add schematic to convert Stache blockquote to SKY UX blockquote ([#4957](https://github.com/blackbaud/skyux/issues/4957)) ([525b627](https://github.com/blackbaud/skyux/commit/525b627b559cf7d1d8e43152decae0d539710402))

## [15.13.0](https://github.com/blackbaud/skyux/compare/15.12.1...15.13.0) (2026-11-17)

### Features

* **components/packages:** add TODO comments for follow-up work in convert-grid-to-data-grid ([#4958](https://github.com/blackbaud/skyux/issues/4958)) ([#4966](https://github.com/blackbaud/skyux/issues/4966)) ([95317e8](https://github.com/blackbaud/skyux/commit/95317e8bad95b5db3d32c6d29039b2130daa3599)), references [#4886](https://github.com/blackbaud/skyux/issues/4886)

### Bug Fixes

* **components/ag-grid:** support row IDs with special characters in row delete and its test harness ([#4965](https://github.com/blackbaud/skyux/issues/4965)) ([3e50556](https://github.com/blackbaud/skyux/commit/3e505567e206418be9cfe5335565ac3c43233992)), references [#4954](https://github.com/blackbaud/skyux/issues/4954) [#4954](https://github.com/blackbaud/skyux/issues/4954)

## [14.27.1](https://github.com/blackbaud/skyux/compare/14.27.0...14.27.1) (2026-11-16)


### Bug Fixes

* **components/text-editor:** update dompurify dependency ([#4935](https://github.com/blackbaud/skyux/issues/4935)) ([#4970](https://github.com/blackbaud/skyux/issues/4970)) ([cc55680](https://github.com/blackbaud/skyux/commit/cc55680baf9ebc3f7e97835cf272dc8263cafed6))

## [15.12.1](https://github.com/blackbaud/skyux/compare/15.12.0...15.12.1) (2026-11-16)

### Bug Fixes

* **components/charts:** mark public API as preview ([#4953](https://github.com/blackbaud/skyux/issues/4953)) ([db2d8e6](https://github.com/blackbaud/skyux/commit/db2d8e6e90c7c79d90e1b9d264ae7b4229a366f8))
* **components/code-examples:** remove undocumented `xxxs` and `xxs` sizes from the basic icon example ([#4959](https://github.com/blackbaud/skyux/issues/4959)) ([9eef7e9](https://github.com/blackbaud/skyux/commit/9eef7e93ecda249a81136083cf191b988d897d0c))
* **components/packages:** install `@skyux-sdk/vitest` in `migrate-karma-to-vitest` when `@skyux-sdk/testing` is not installed ([#4968](https://github.com/blackbaud/skyux/issues/4968)) ([ae0bac8](https://github.com/blackbaud/skyux/commit/ae0bac882765ee0b44c2833fb7643a43d5f3e949))
* **components/packages:** keep replaced close tags that directly follow another swapped tag ([#4963](https://github.com/blackbaud/skyux/issues/4963)) ([3cd1309](https://github.com/blackbaud/skyux/commit/3cd13091c9d13e2c3ccd6c4d713e4e40e266909c)), references [#4962](https://github.com/blackbaud/skyux/issues/4962)

## [14.27.0](https://github.com/blackbaud/skyux/compare/14.26.0...14.27.0) (2026-11-13)


### Features

* add `data-grid` row delete confirmation support and `ag-grid-wrapper` row delete test harness support ([#4886](https://github.com/blackbaud/skyux/issues/4886)) ([#4954](https://github.com/blackbaud/skyux/issues/4954)) ([c71e419](https://github.com/blackbaud/skyux/commit/c71e419673d33ed452de6bd3fdbca8688e980700)), closes [AB#4187790](https://dev.azure.com/blackbaud/Products/_workitems/edit/4187790) [#4577](https://github.com/blackbaud/skyux/issues/4577) [#4885](https://github.com/blackbaud/skyux/issues/4885)
* **components/packages:** add TODO comments for follow-up work in convert-grid-to-data-grid ([#4958](https://github.com/blackbaud/skyux/issues/4958)) ([b3e3c1a](https://github.com/blackbaud/skyux/commit/b3e3c1a108065b9ab5984628d2c77b22e3c9d7fd)), closes [AB#4187790](https://dev.azure.com/blackbaud/Products/_workitems/edit/4187790) [#4954](https://github.com/blackbaud/skyux/issues/4954) [#4954](https://github.com/blackbaud/skyux/issues/4954) [#4817](https://github.com/blackbaud/skyux/issues/4817)


### Bug Fixes

* **components/packages:** keep replaced close tags that directly follow another swapped tag ([#4962](https://github.com/blackbaud/skyux/issues/4962)) ([7d7b3a1](https://github.com/blackbaud/skyux/commit/7d7b3a1e38dbbf5df9e5a32f3970937667afd806)), closes [#4958](https://github.com/blackbaud/skyux/issues/4958)

## [15.12.0](https://github.com/blackbaud/skyux/compare/15.11.0...15.12.0) (2026-11-12)

### Features

* **components/charts:** add data point click event and keyboard navigation ([#4946](https://github.com/blackbaud/skyux/issues/4946)) ([3a5a20f](https://github.com/blackbaud/skyux/commit/3a5a20f0977d6192981318d63db1a64d2af3405f))
* **components/packages:** add schematic to convert Stache code to SKY UX code ([#4952](https://github.com/blackbaud/skyux/issues/4952)) ([d800bc6](https://github.com/blackbaud/skyux/commit/d800bc648c3618fefaaeece8884bf74c624bb241))

### Bug Fixes

* **components/packages:** scan the whole project root when migrating and checking package usage ([#4955](https://github.com/blackbaud/skyux/issues/4955)) ([88f91b2](https://github.com/blackbaud/skyux/commit/88f91b27bb7fd1caf528648ba2aa07f7781c9367))

## [15.11.0](https://github.com/blackbaud/skyux/compare/15.10.0...15.11.0) (2026-11-06)

### Features

* **components/charts:** add keyboard-accessible legend ([#4941](https://github.com/blackbaud/skyux/issues/4941)) ([cbc4250](https://github.com/blackbaud/skyux/commit/cbc42509394a9384fa006f7991120dcb5224553e))

### Bug Fixes

* **components/docs-tools:** render type links in function signature snippets ([#4948](https://github.com/blackbaud/skyux/issues/4948)) ([ebdc12c](https://github.com/blackbaud/skyux/commit/ebdc12c2f66d81ddd30da581a69220efaba30c11))
* **components/packages:** only rename `expectAsync` calls to SKY UX async matchers in `migrate-karma-to-vitest` ([#4947](https://github.com/blackbaud/skyux/issues/4947)) ([50c146a](https://github.com/blackbaud/skyux/commit/50c146a896a6712262a412c0bd38b6994c7062ab))

## [15.10.0](https://github.com/blackbaud/skyux/compare/15.9.0...15.10.0) (2026-11-05)

### Features

* **components/layout:** add blockquote component ([#4936](https://github.com/blackbaud/skyux/issues/4936)) ([0faae9e](https://github.com/blackbaud/skyux/commit/0faae9e9326e779e52d2a47ae0b198d1d0d18c5e))
* use `sky-code` for inline code in docs-tools and code examples ([#4933](https://github.com/blackbaud/skyux/issues/4933)) ([7335a25](https://github.com/blackbaud/skyux/commit/7335a2541806373e4995821a4142a136a41bc5e4))

## [15.9.0](https://github.com/blackbaud/skyux/compare/15.8.0...15.9.0) (2026-11-04)

### Features

* add a summary to each documentation group in the manifest ([#4937](https://github.com/blackbaud/skyux/issues/4937)) ([db41bac](https://github.com/blackbaud/skyux/commit/db41bac201f2bc61b38640ad9a817f3b56c8e760))
* **sdk/skyux-eslint:** add no-nested-help-inline ESLint rule ([#4932](https://github.com/blackbaud/skyux/issues/4932)) ([102cb2c](https://github.com/blackbaud/skyux/commit/102cb2c1f22e8aa8c45b7f774ef8f5d49c6de5b7))

## [15.8.0](https://github.com/blackbaud/skyux/compare/15.7.1...15.8.0) (2026-11-03)

### Features

* add @skyux/code library with code component ([#4925](https://github.com/blackbaud/skyux/issues/4925)) ([5052ec3](https://github.com/blackbaud/skyux/commit/5052ec3420782917ebb50c682e13e01c052bcf5b))

### Bug Fixes

* **components/text-editor:** update dompurify dependency ([#4935](https://github.com/blackbaud/skyux/issues/4935)) ([8ff92a3](https://github.com/blackbaud/skyux/commit/8ff92a313bb2da72eebbdb91808b6cebd00c2693))

## [15.7.1](https://github.com/blackbaud/skyux/compare/15.7.0...15.7.1) (2026-10-30)

### Bug Fixes

* **components/pages:** preserve page help key when action hub help key is unset ([#4928](https://github.com/blackbaud/skyux/issues/4928)) ([32999b9](https://github.com/blackbaud/skyux/commit/32999b9e4bc9899b976d92fcbf32ebec0a8e6038))

## [15.7.0](https://github.com/blackbaud/skyux/compare/15.6.0...15.7.0) (2026-10-29)

### Features

* read container context overrides in buttons, links, and icons ([#4927](https://github.com/blackbaud/skyux/issues/4927)) ([1ace390](https://github.com/blackbaud/skyux/commit/1ace390f3d2dff268d9ba75463c9ba81ae819e5f))

### Bug Fixes

* use icon color tokens for icons in buttons ([#4924](https://github.com/blackbaud/skyux/issues/4924)) ([cbae863](https://github.com/blackbaud/skyux/commit/cbae863aeee723f02d7ca60115b5de1ff24d0ee6))

## [15.6.0](https://github.com/blackbaud/skyux/compare/15.5.0...15.6.0) (2026-10-23)

### Features

* **components/data-manager:** configure the data manager from the template and make SkyDataManagerService optional ([#4862](https://github.com/blackbaud/skyux/issues/4862)) ([#4921](https://github.com/blackbaud/skyux/issues/4921)) ([ed8b90f](https://github.com/blackbaud/skyux/commit/ed8b90fefa7fe799a5e112eda3b067c0b546d092))
* support AG Grid 36.2.0 ([#4913](https://github.com/blackbaud/skyux/issues/4913)) ([b362ae8](https://github.com/blackbaud/skyux/commit/b362ae837bb280bc96b328930052a9bedbf73756))

## [14.26.0](https://github.com/blackbaud/skyux/compare/14.25.0...14.26.0) (2026-10-23)


### Features

* **components/data-manager:** configure the data manager from the template and make SkyDataManagerService optional ([#4862](https://github.com/blackbaud/skyux/issues/4862)) ([bd3aa39](https://github.com/blackbaud/skyux/commit/bd3aa39e0170b6286589b30c6cb3c174801ee811)), closes [AB#4144399](https://dev.azure.com/blackbaud/Products/_workitems/edit/4144399)

## [14.25.0](https://github.com/blackbaud/skyux/compare/14.24.0...14.25.0) (2026-10-22)


### Features

* **components/data-grid:** add a dock layout option ([#4498](https://github.com/blackbaud/skyux/issues/4498)) ([51a941d](https://github.com/blackbaud/skyux/commit/51a941dce3d59f7a87283e648deebaeefcb18d6e)), closes [AB#3965849](https://dev.azure.com/blackbaud/Products/_workitems/edit/3965849) [AB#3898164](https://dev.azure.com/blackbaud/Products/_workitems/edit/3898164)

## [15.5.0](https://github.com/blackbaud/skyux/compare/15.4.0...15.5.0) (2026-10-22)

### Features

* **components/charts:** add line chart component ([#4899](https://github.com/blackbaud/skyux/issues/4899)) ([9c39e20](https://github.com/blackbaud/skyux/commit/9c39e209515062575ce25d47b0217915cc88f91b))
* **components/code-examples:** use button component in code examples ([#4916](https://github.com/blackbaud/skyux/issues/4916)) ([169c7ae](https://github.com/blackbaud/skyux/commit/169c7ae539e5e53facc3e1592d386c4754446757))
* **components/data-grid:** add a dock layout option ([#4498](https://github.com/blackbaud/skyux/issues/4498)) ([#4906](https://github.com/blackbaud/skyux/issues/4906)) ([6c4ec91](https://github.com/blackbaud/skyux/commit/6c4ec9142a0fc0e770300ca85c53d29a097007fd))
* **components/data-grid:** add column help inline methods to data grid harness ([#4907](https://github.com/blackbaud/skyux/issues/4907)) ([e866f1e](https://github.com/blackbaud/skyux/commit/e866f1ec2090e3374893446a157652812516643f))
* **components/forms:** add `ariaControls`, `ariaExpanded`, and `ariaHasPopup` to button component ([#4910](https://github.com/blackbaud/skyux/issues/4910)) ([375a0d9](https://github.com/blackbaud/skyux/commit/375a0d975f4367362a371d6d23e72d72588471a6))
* **components/forms:** add `ariaLabel` to button component ([#4903](https://github.com/blackbaud/skyux/issues/4903)) ([51da0d8](https://github.com/blackbaud/skyux/commit/51da0d809b0bf18bf36eadff4320c007ad4388e1))
* **components/forms:** add input box button component ([#4902](https://github.com/blackbaud/skyux/issues/4902)) ([1240ae6](https://github.com/blackbaud/skyux/commit/1240ae605841e3513e78a520ce0580d04f21f275))

### Bug Fixes

* **components/forms:** input box textarea scrollbar no longer overlaps the border ([#4909](https://github.com/blackbaud/skyux/issues/4909)) ([476330a](https://github.com/blackbaud/skyux/commit/476330a6ac0b8628ac64af4f8068564b9a9cd566))
* **docs-tools:** code example viewer has correct spacing around code content ([#4915](https://github.com/blackbaud/skyux/issues/4915)) ([7080d89](https://github.com/blackbaud/skyux/commit/7080d89ada1cf1038bc3832ec3af80107326a2b7))

## [15.4.0](https://github.com/blackbaud/skyux/compare/15.3.0...15.4.0) (2026-10-15)

### Features

* support Angular 22.2 and vitest 5 ([#4900](https://github.com/blackbaud/skyux/issues/4900)) ([6ff552d](https://github.com/blackbaud/skyux/commit/6ff552da1703591859fdf5cb666931c5e9f1705b)), references [#4649](https://github.com/blackbaud/skyux/issues/4649) [blackbaud/skyux-dev-infra#275](https://github.com/blackbaud/skyux-dev-infra/issues/275)

## [15.3.0](https://github.com/blackbaud/skyux/compare/15.2.0...15.3.0) (2026-10-14)

### Features

* add `data-grid` row delete confirmation support and `ag-grid-wrapper` row delete test harness support ([#4886](https://github.com/blackbaud/skyux/issues/4886)) ([8de7082](https://github.com/blackbaud/skyux/commit/8de70821d2870b56316cc2ad777af9039f553013))
* **components/data-grid:** integrate with the data manager view controller ([#4880](https://github.com/blackbaud/skyux/issues/4880)) ([#4896](https://github.com/blackbaud/skyux/issues/4896)) ([8e5f786](https://github.com/blackbaud/skyux/commit/8e5f7867ea15a3238bff27a339cf49ef35dd90ec)), references [#4879](https://github.com/blackbaud/skyux/issues/4879)
* **components/data-manager:** add view controller for column, sort, selection, and sizing sync ([#4879](https://github.com/blackbaud/skyux/issues/4879)) ([#4895](https://github.com/blackbaud/skyux/issues/4895)) ([9bf9b4f](https://github.com/blackbaud/skyux/commit/9bf9b4f1935eabbfc4b141c217348286d3976376))
* **components/forms:** add default theme and page header actions compatibility to button component ([#4890](https://github.com/blackbaud/skyux/issues/4890)) ([e2ef9cd](https://github.com/blackbaud/skyux/commit/e2ef9cd7893b49e55afad1051129816b565420cf))

### Bug Fixes

* **components/layout:** resolve nested fluid grid gutters against the nearest grid ([#4888](https://github.com/blackbaud/skyux/issues/4888)) ([4a58176](https://github.com/blackbaud/skyux/commit/4a58176fe91da3fce788e7d72baf6fed4f0b474e))
* **components/tiles:** allow tiles to be dropped below the last tile in a shorter dashboard column ([#4889](https://github.com/blackbaud/skyux/issues/4889)) ([#4891](https://github.com/blackbaud/skyux/issues/4891)) ([d27b73f](https://github.com/blackbaud/skyux/commit/d27b73f4ba1029ca9aec4f5476b79c5c89be6a40))

## [14.24.0](https://github.com/blackbaud/skyux/compare/14.23.0...14.24.0) (2026-10-13)


### Features

* **components/data-grid:** integrate with the data manager view controller ([#4880](https://github.com/blackbaud/skyux/issues/4880)) ([fc6b69f](https://github.com/blackbaud/skyux/commit/fc6b69f45a2c8b3561fa2733df33ae0573e2a9a8)), closes [AB#4144434](https://dev.azure.com/blackbaud/Products/_workitems/edit/4144434) [#4879](https://github.com/blackbaud/skyux/issues/4879)
* **components/data-manager:** add view controller for column, sort, selection, and sizing sync ([#4879](https://github.com/blackbaud/skyux/issues/4879)) ([d9fba17](https://github.com/blackbaud/skyux/commit/d9fba178236eaea4213a62d59015179d6ec92cc4)), closes [AB#4144432](https://dev.azure.com/blackbaud/Products/_workitems/edit/4144432) [#4880](https://github.com/blackbaud/skyux/issues/4880) [#4880](https://github.com/blackbaud/skyux/issues/4880)


### Bug Fixes

* **components/layout:** resolve nested fluid grid gutters against the nearest grid ([#4888](https://github.com/blackbaud/skyux/issues/4888)) ([#4894](https://github.com/blackbaud/skyux/issues/4894)) ([0c4fd09](https://github.com/blackbaud/skyux/commit/0c4fd09353612f3f2febe4109cb83611be7b22c3)), closes [AB#4151438](https://dev.azure.com/blackbaud/Products/_workitems/edit/4151438)
* **components/tiles:** allow tiles to be dropped below the last tile in a shorter dashboard column ([#4889](https://github.com/blackbaud/skyux/issues/4889)) ([dd1f30a](https://github.com/blackbaud/skyux/commit/dd1f30ae6b17a1610753df3e367c1488db365129)), closes [AB#4151740](https://dev.azure.com/blackbaud/Products/_workitems/edit/4151740) [#4225](https://github.com/blackbaud/skyux/issues/4225)

## [15.2.0](https://github.com/blackbaud/skyux/compare/15.1.0...15.2.0) (2026-10-09)

### Features

* **components/ag-grid:** add test harnesses for render waiting and provide code example tests ([#4885](https://github.com/blackbaud/skyux/issues/4885)) ([a0373a7](https://github.com/blackbaud/skyux/commit/a0373a7d86ba8a01b2f9e79c7caacbdc4b27ecc2))

## [15.1.0](https://github.com/blackbaud/skyux/compare/15.0.3...15.1.0) (2026-10-09)

### Features

* **components/data-grid:** add `helpKey` input to data grid column ([#4883](https://github.com/blackbaud/skyux/issues/4883)) ([cc78f1e](https://github.com/blackbaud/skyux/commit/cc78f1e7151e50af4614982ba99a9df80329b998))
* **components/forms:** add button code examples and support for modal footer ([#4878](https://github.com/blackbaud/skyux/issues/4878)) ([e875ff3](https://github.com/blackbaud/skyux/commit/e875ff342ae4e5df40fbff46f4aca85e6e3682a3))
* **components/pages:** add helpKey input to action hub ([#4882](https://github.com/blackbaud/skyux/issues/4882)) ([30235bc](https://github.com/blackbaud/skyux/commit/30235bc2a9f34d95b17adfdd30fbb6f0a85b579c))
* **components/theme:** coerce theme mode to one supported by the theme and brand ([#4872](https://github.com/blackbaud/skyux/issues/4872)) ([#4873](https://github.com/blackbaud/skyux/issues/4873)) ([6e7a34a](https://github.com/blackbaud/skyux/commit/6e7a34ab43a1d830384bbcfe3fee793fe1c8115d))

### Bug Fixes

* **components/text-editor:** load BLKB Sans in the editor and rename the default font option ([#4877](https://github.com/blackbaud/skyux/issues/4877)) ([8c2368d](https://github.com/blackbaud/skyux/commit/8c2368d8cd866c196df58aded8cac87c4d5f5204))
* **sdk/vitest:** publish the matchers setup file as TypeScript ([#4884](https://github.com/blackbaud/skyux/issues/4884)) ([73e546d](https://github.com/blackbaud/skyux/commit/73e546d35a30c47c889abe20b443a995177f4fd3))

## [14.23.0](https://github.com/blackbaud/skyux/compare/14.22.4...14.23.0) (2026-10-07)


### Features

* **components/theme:** coerce theme mode to one supported by the theme and brand ([#4872](https://github.com/blackbaud/skyux/issues/4872)) ([0bdeeff](https://github.com/blackbaud/skyux/commit/0bdeeff55bef2603499c9489e0450456ecf3b971))

## [15.0.3](https://github.com/blackbaud/skyux/compare/15.0.2...15.0.3) (2026-10-05)

### Bug Fixes

* **components/data-grid:** update module registration to only include necessary modules ([#4866](https://github.com/blackbaud/skyux/issues/4866)) ([#4869](https://github.com/blackbaud/skyux/issues/4869)) ([3fc2197](https://github.com/blackbaud/skyux/commit/3fc219796d73adbae1d494f897aaa6f5cc0cdb7d))
* **components/forms:** allow undefined iconName for button component ([#4868](https://github.com/blackbaud/skyux/issues/4868)) ([0e6940c](https://github.com/blackbaud/skyux/commit/0e6940c1c643649f746ebd6ce9726b7cdf6a9061))

## [14.22.4](https://github.com/blackbaud/skyux/compare/14.22.3...14.22.4) (2026-10-05)


### Bug Fixes

* **components/data-grid:** update module registration to only include necessary modules ([#4866](https://github.com/blackbaud/skyux/issues/4866)) ([cc4c86c](https://github.com/blackbaud/skyux/commit/cc4c86c69709314f124f2f5efb64d481b3e551f0)), closes [AB#4145452](https://dev.azure.com/blackbaud/Products/_workitems/edit/4145452)

## [15.0.2](https://github.com/blackbaud/skyux/compare/15.0.1...15.0.2) (2026-10-02)

### Bug Fixes

* **components/packages:** pin migration schematics ([#4859](https://github.com/blackbaud/skyux/issues/4859)) ([8f5212d](https://github.com/blackbaud/skyux/commit/8f5212daaf67aaec82e5e45b0ef764a2aa66e48e))

## [15.0.1](https://github.com/blackbaud/skyux/compare/15.0.0...15.0.1) (2026-10-01)

### Bug Fixes

* **components/data-grid:** preserve flex column widths when an initial sort is set ([#4847](https://github.com/blackbaud/skyux/issues/4847)) ([#4852](https://github.com/blackbaud/skyux/issues/4852)) ([b851431](https://github.com/blackbaud/skyux/commit/b85143104eebf7f8253d6ac7df8f7662c9fe81a3)), closes [#4824](https://github.com/blackbaud/skyux/issues/4824)
* **components/layout:** action button with a skyHref permalink stays hidden when the resolver settles quickly ([#4854](https://github.com/blackbaud/skyux/issues/4854)) ([#4855](https://github.com/blackbaud/skyux/issues/4855)) ([f2d0837](https://github.com/blackbaud/skyux/commit/f2d08370da7ee4b62a1d4a18913feb53e0760401))

## [14.22.3](https://github.com/blackbaud/skyux/compare/14.22.2...14.22.3) (2026-10-01)


### Bug Fixes

* **components/layout:** action button with a skyHref permalink stays hidden when the resolver settles quickly ([#4854](https://github.com/blackbaud/skyux/issues/4854)) ([c5b7336](https://github.com/blackbaud/skyux/commit/c5b73366c45b3d8e7f2b72e843e3e0070bfcefd4))

## [14.22.2](https://github.com/blackbaud/skyux/compare/14.22.1...14.22.2) (2026-09-30)


### Bug Fixes

* **components/data-grid:** preserve flex column widths when an initial sort is set ([#4847](https://github.com/blackbaud/skyux/issues/4847)) ([4359b17](https://github.com/blackbaud/skyux/commit/4359b17f2ce7b05a35d82c21f08a79653168d982)), closes [AB#4134640](https://dev.azure.com/blackbaud/Products/_workitems/edit/4134640) [#4824](https://github.com/blackbaud/skyux/issues/4824)

## [15.0.0](https://github.com/blackbaud/skyux/compare/14.22.1...15.0.0) (2026-09-29)

### ⚠ BREAKING CHANGES

* **components/theme:** `sky-btn-disable` no longer disables pointer events (#4628)
* **sdk/skyux-eslint:** add `no-native-click` ESLint rule to recommended ruleset (#4807)
* **components/packages:** add migration to remove @skyux/packages/polyfills from projects (#4555)
* add support for Angular 22 (#4464)
* **sdk/testing:** deprecate `SkyAppTestUtility` and `SkyBy` testing utils (#4651)
* **components/layout:** description lists use medium stacked spacing between stacked items and do not have extra margins at the bottom of horizontal description lists (#4668)
* **components/i18n:** getString/getStrings observables no longer complete
* hide fluid grid's outer margin by default and add inset input (#4674)
* **components/pages:** Needs-attention blocks without any items are no longer displayed.
* **components/datetime:** remove `skyTimepickerRetainInvalidValues` input (#4587)
* **components/layout:** remove deprecated SkyBoxHeaderComponent (#4617)
* **components/forms:** remove deprecated SkyFileAttachmentLabelComponent (#4618)
* **components/modals:** remove deprecated SkyModalHeaderComponent (#4623)
* **components/select-field:** remove deprecated SkySelectFieldComponent (#4625)
* **components/forms:** remove deprecated SkyToggleSwitchLabelComponent (#4620)
* report unlabeled components in `prefer-label-text` rule (#4652)
* **components/ag-grid:** requires ag-grid-community/ag-grid-angular/ag-grid-enterprise 36.x.
* **sdk/testing:** retain default rules when custom overrides are assigned to `toBeAccessible` matcher (#4682)
* the recommended ESLint and Stylelint configs now enable `no-invalid-sky-classnames` (TS and template), `no-invalid-sky-custom-properties`, and `no-deprecated-sky-scss-variables`.
* **components/tiles:** tile dashboard remains multi-column at the sm breakpoint (#4694)
* toolbar, filter bar, and list summary inherit container padding (#4707)
* update `@skyux/icons`, `axe-core`, `autonumeric`, `dompurify`, `eslint`, `marked`, `stylelint`, `typescript-eslint`, and `validator` dependencies (#4522)
* **components/theme:** update heading 5 color to use deemphasized text color (#4533)
* **components/layout:** use number transform for fluid grid column size inputs (#4534)
* **sdk/testing:** visibility checks no longer ignore earlier failed rules (#4616)

### Features

* add `@skyux-sdk/testing` and `@skyux-sdk/vitest` public API to manifest ([#4728](https://github.com/blackbaud/skyux/issues/4728)) ([d55def0](https://github.com/blackbaud/skyux/commit/d55def07c0be32fdad5977c431a9faba03371efe))
* add `@skyux-sdk/vitest` package ([#4664](https://github.com/blackbaud/skyux/issues/4664)) ([3b0feab](https://github.com/blackbaud/skyux/commit/3b0feab4ed6d4dd563288a93d6d6e8ceaa6d72ca))
* add locale-aware AG Grid text ([#4615](https://github.com/blackbaud/skyux/issues/4615)) ([af2509e](https://github.com/blackbaud/skyux/commit/af2509e3667d04f5f062b1014052b9c404994aae)), references [#200](https://github.com/blackbaud/skyux/issues/200)
* add style public API rules to recommended ESLint and Stylelint rulesets ([#4684](https://github.com/blackbaud/skyux/issues/4684)) ([ac2c696](https://github.com/blackbaud/skyux/commit/ac2c696d765efc67011be746db52281d54ff73fc))
* add support for `intl-tel-input@29.1.2` ([#4515](https://github.com/blackbaud/skyux/issues/4515)) ([0d94230](https://github.com/blackbaud/skyux/commit/0d942307ab609f0a5c2d2f80930f7e702f7f429a))
* add support for Angular 22 ([#4464](https://github.com/blackbaud/skyux/issues/4464)) ([33ec181](https://github.com/blackbaud/skyux/commit/33ec181055f2b8545f2204dcf655e82e91f8534a))
* **components/ag-grid:** add grid testing providers and deterministic render waits ([#4577](https://github.com/blackbaud/skyux/issues/4577)) ([4dfe78c](https://github.com/blackbaud/skyux/commit/4dfe78ce43e5dd7abfb09d191b50d2f4dd827e0f))
* **components/ag-grid:** support AG Grid 36.0.0 ([#4578](https://github.com/blackbaud/skyux/issues/4578))
* **components/charts:** add testing harnesses ([#4542](https://github.com/blackbaud/skyux/issues/4542))  ([#4546](https://github.com/blackbaud/skyux/issues/4546)) ([f2b612d](https://github.com/blackbaud/skyux/commit/f2b612deea1b0d06518ea30fd37ed5ec84854382))
* **components/charts:** graduate charts from developer preview ([#4828](https://github.com/blackbaud/skyux/issues/4828)) ([d38edb9](https://github.com/blackbaud/skyux/commit/d38edb996b2cd983f110ae96f7189cbe9e34dcdd))
* **components/core:** support masking additional edges for scrollable host clip path ([#4543](https://github.com/blackbaud/skyux/issues/4543)) ([c498e0e](https://github.com/blackbaud/skyux/commit/c498e0e0b1b8cbe2591452e2d465d12b68273f73))
* **components/datetime:** remove `skyTimepickerRetainInvalidValues` input ([#4587](https://github.com/blackbaud/skyux/issues/4587)) ([24f1e03](https://github.com/blackbaud/skyux/commit/24f1e03bb228a4d238be4234f85183542380deac))
* **components/datetime:** set datepicker value to today when F3 is pressed ([#4662](https://github.com/blackbaud/skyux/issues/4662)) ([02f2e22](https://github.com/blackbaud/skyux/commit/02f2e2256a693af412c458b6a8aad2b93b0ffb2f))
* **components/forms:** add `sky-button` component ([#4779](https://github.com/blackbaud/skyux/issues/4779)) ([a0b007f](https://github.com/blackbaud/skyux/commit/a0b007f46c560c17fdf23cd792fd589ec5d4a889))
* **components/forms:** deprecate character counter component ([#4714](https://github.com/blackbaud/skyux/issues/4714)) ([380ded6](https://github.com/blackbaud/skyux/commit/380ded612829c9406a36ed8cb6df5ed2753ff20a))
* **components/forms:** remove deprecated SkyFileAttachmentLabelComponent ([#4618](https://github.com/blackbaud/skyux/issues/4618)) ([160d457](https://github.com/blackbaud/skyux/commit/160d4573f81aba59d10321ef5764dfee4e8acc11))
* **components/forms:** remove deprecated SkyToggleSwitchLabelComponent ([#4620](https://github.com/blackbaud/skyux/issues/4620)) ([b95d193](https://github.com/blackbaud/skyux/commit/b95d193399b5864c46a37456b7ef881adf8d3b69))
* **components/i18n:** make getString/getStrings update on locale changes ([#4610](https://github.com/blackbaud/skyux/issues/4610))
* **components/layout:** remove deprecated SkyBoxHeaderComponent ([#4617](https://github.com/blackbaud/skyux/issues/4617)) ([62beb9b](https://github.com/blackbaud/skyux/commit/62beb9b2528c936e563045332ca8b476b5ae25bf))
* **components/layout:** undeprecate card component ([#4821](https://github.com/blackbaud/skyux/issues/4821)) ([51c8bde](https://github.com/blackbaud/skyux/commit/51c8bdee3731e7fc09300b07e6f7deea4958bf1b))
* **components/layout:** use number transform for fluid grid column size inputs ([#4534](https://github.com/blackbaud/skyux/issues/4534)) ([40241aa](https://github.com/blackbaud/skyux/commit/40241aa479f8223e213653dafec942707f08f584))
* **components/lists:** add accessible single-select mode to repeater ([#4573](https://github.com/blackbaud/skyux/issues/4573)) ([e7c1d86](https://github.com/blackbaud/skyux/commit/e7c1d86743d76da9b805534486214bb418fd210c))
* **components/modals:** remove deprecated SkyModalHeaderComponent ([#4623](https://github.com/blackbaud/skyux/issues/4623)) ([bd816e7](https://github.com/blackbaud/skyux/commit/bd816e7da751d8bb0f24996a99534f355fc95cb5))
* **components/packages:** add `migrate-karma-to-vitest` generate schematic ([#4708](https://github.com/blackbaud/skyux/issues/4708)) ([1f5ac11](https://github.com/blackbaud/skyux/commit/1f5ac11e41133ac30713d97ea0a5306d50edf10b))
* **components/packages:** add migration to remove @skyux/packages/polyfills from projects ([#4555](https://github.com/blackbaud/skyux/issues/4555)) ([960f5e6](https://github.com/blackbaud/skyux/commit/960f5e65690d5fc8f204cf0b48fbc1e6162002ac))
* **components/packages:** remove unused references to SkySelectFieldModule during migration ([#4785](https://github.com/blackbaud/skyux/issues/4785)) ([238b8b3](https://github.com/blackbaud/skyux/commit/238b8b3d1c7fe6c1c79c5fa8a1c64044aef4852f))
* **components/pages:** hide needs-attention block when empty ([#4477](https://github.com/blackbaud/skyux/issues/4477)) ([ac7da1d](https://github.com/blackbaud/skyux/commit/ac7da1d57d21b73be111c79cd1812ecbcaf4403b))
* **components/select-field:** remove deprecated SkySelectFieldComponent ([#4625](https://github.com/blackbaud/skyux/issues/4625)) ([0458b51](https://github.com/blackbaud/skyux/commit/0458b51c232d406f5f49db1f100496d40b0e0ec3))
* **components/tabs:** vertical tabs support the same layout options as tabs ([#4786](https://github.com/blackbaud/skyux/issues/4786)) ([e28d69b](https://github.com/blackbaud/skyux/commit/e28d69b4e4dcb5e04a0732ff5f0dab1a866cdb46))
* **components/tiles:** tile dashboard remains multi-column at the sm breakpoint ([#4694](https://github.com/blackbaud/skyux/issues/4694)) ([0189da9](https://github.com/blackbaud/skyux/commit/0189da9017883a5a10a016c9b9f4ff8cb0477749))
* **components/validation:** add sky email and url signal validators ([#4685](https://github.com/blackbaud/skyux/issues/4685)) ([43c4d01](https://github.com/blackbaud/skyux/commit/43c4d0183a3bba1c3d1e36d10da64c40200bad37)), references [#4629](https://github.com/blackbaud/skyux/issues/4629) [#4686](https://github.com/blackbaud/skyux/issues/4686) [#4687](https://github.com/blackbaud/skyux/issues/4687) [#4688](https://github.com/blackbaud/skyux/issues/4688) [#4689](https://github.com/blackbaud/skyux/issues/4689) [#4690](https://github.com/blackbaud/skyux/issues/4690) [#4691](https://github.com/blackbaud/skyux/issues/4691)
* dark mode uses new `steel-grey` color scheme ([#4716](https://github.com/blackbaud/skyux/issues/4716)) ([07ab8d3](https://github.com/blackbaud/skyux/commit/07ab8d328821d22594099be870c937ff7918cfd6))
* hide fluid grid's outer margin by default and add inset input ([#4674](https://github.com/blackbaud/skyux/issues/4674)) ([ab00d29](https://github.com/blackbaud/skyux/commit/ab00d29c4440dfeb66d56f88ae74a3a0ea00d0db))
* report unlabeled components in `prefer-label-text` rule ([#4652](https://github.com/blackbaud/skyux/issues/4652)) ([7830ee9](https://github.com/blackbaud/skyux/commit/7830ee967cab9fa5b15659a000d282b5befe544c))
* **sdk/skyux-eslint:** add `no-native-click` ESLint rule to recommended ruleset ([#4807](https://github.com/blackbaud/skyux/issues/4807)) ([e6441a1](https://github.com/blackbaud/skyux/commit/e6441a12f52f756af068d06dd6da178fba646d70))
* **sdk/stylelint-config-skyux:** include `skyux-stylelint/no-sky-theme-imports` in recommended configuration ([#4795](https://github.com/blackbaud/skyux/issues/4795)) ([2233d71](https://github.com/blackbaud/skyux/commit/2233d71e685afca1185b8a66b8bfc8510a8dc774))
* **sdk/testing:** deprecate `SkyAppTestUtility` and `SkyBy` testing utils ([#4651](https://github.com/blackbaud/skyux/issues/4651)) ([2c100e5](https://github.com/blackbaud/skyux/commit/2c100e5dd32e243fea37451890ea67f85b000793))
* support Angular 22.1 ([#4649](https://github.com/blackbaud/skyux/issues/4649)) ([bd95643](https://github.com/blackbaud/skyux/commit/bd956439ea9811e2501cd7d0d105a6b314091a58))
* update `@skyux/icons`, `axe-core`, `autonumeric`, `dompurify`, `eslint`, `marked`, `stylelint`, `typescript-eslint`, and `validator` dependencies ([#4522](https://github.com/blackbaud/skyux/issues/4522)) ([1a687cf](https://github.com/blackbaud/skyux/commit/1a687cfc0622411a44bd5e3fd8c07c6c45ceeecb))

### Bug Fixes

* **components/core:** dispatch change event during `SkyAppTestUtility.setInputValue` ([#4676](https://github.com/blackbaud/skyux/issues/4676)) ([9d9a2f1](https://github.com/blackbaud/skyux/commit/9d9a2f1c4f2705413693f9829e9bcea6d800fbf3))
* **components/forms:** make file attachment file link keyboard accessible ([#4638](https://github.com/blackbaud/skyux/issues/4638)) ([2151133](https://github.com/blackbaud/skyux/commit/2151133428aee873afa324c8f0256c3f5a674053))
* **components/forms:** remove reference to character counter component in the input box `characterLimit` docs ([#4730](https://github.com/blackbaud/skyux/issues/4730)) ([6c846be](https://github.com/blackbaud/skyux/commit/6c846be2a5062825d9f0a7c871f11b1a4ce4fdc9))
* **components/i18n:** add detailed deprecation documentation for legacy i18n services ([#4696](https://github.com/blackbaud/skyux/issues/4696)) ([621a91b](https://github.com/blackbaud/skyux/commit/621a91b49faa9876c05768bcec4d6109214c18cf))
* **components/layout:** description lists use medium stacked spacing between stacked items and do not have extra margins at the bottom of horizontal description lists ([#4668](https://github.com/blackbaud/skyux/issues/4668)) ([437407f](https://github.com/blackbaud/skyux/commit/437407f4414c474debd2d7f94b96426e641a4c6e))
* **components/lists:** remove repeater item extra vertical space ([#4702](https://github.com/blackbaud/skyux/issues/4702)) ([b10c528](https://github.com/blackbaud/skyux/commit/b10c528cac55a575eddddafe6ad1a89a44ed672b))
* **components/packages:** duplicate provider tokens in legacy-i18n-services migration ([#4816](https://github.com/blackbaud/skyux/issues/4816)) ([88c42f5](https://github.com/blackbaud/skyux/commit/88c42f5c243ffe70365fc66c9e20819091a25388))
* **components/packages:** legacy resource service migrations should handle utf bom ([#4757](https://github.com/blackbaud/skyux/issues/4757)) ([7493666](https://github.com/blackbaud/skyux/commit/74936662d68664d6579b769bf6e118a14a4433a8))
* **components/packages:** only add stylesheets to targets whose builder supports them ([#4792](https://github.com/blackbaud/skyux/issues/4792)) ([ba717af](https://github.com/blackbaud/skyux/commit/ba717aff01c7743abba3ae0e81d4b5da8cda6a29))
* **components/packages:** remove class references from TestBed.configureTestingModule imports ([#4817](https://github.com/blackbaud/skyux/issues/4817)) ([641f822](https://github.com/blackbaud/skyux/commit/641f822bd977fa71782f02373d677851c843671a))
* **components/packages:** replace `expectAsync` calls with `expect` when migrating tests to vitest ([#4723](https://github.com/blackbaud/skyux/issues/4723)) ([ed574b1](https://github.com/blackbaud/skyux/commit/ed574b1baaf312d965d00c9766266ec18321be11))
* **components/theme:** `sky-btn-disable` no longer disables pointer events ([#4628](https://github.com/blackbaud/skyux/issues/4628)) ([949894b](https://github.com/blackbaud/skyux/commit/949894bae64cdd321f71b6ad703d7954824179af))
* **components/theme:** default theme disabled buttons do not have interactive styles ([#4790](https://github.com/blackbaud/skyux/issues/4790)) ([85ebed6](https://github.com/blackbaud/skyux/commit/85ebed659a74c24758d8c77b7d313e56e8ffd15a))
* **components/theme:** update heading 5 color to use deemphasized text color ([#4533](https://github.com/blackbaud/skyux/issues/4533)) ([fc08528](https://github.com/blackbaud/skyux/commit/fc08528f1c1f229c75053fb00257e90669b6fafe))
* report the underlying axe error when accessibility checks fail ([#4712](https://github.com/blackbaud/skyux/issues/4712)) ([05a7184](https://github.com/blackbaud/skyux/commit/05a7184456da82d293b089a1a0974f2f09a8839c))
* **sdk/skyux-stylelint:** no-deprecated-sky-scss-variables fix should handle scss namespacing ([#4758](https://github.com/blackbaud/skyux/issues/4758)) ([5ea208c](https://github.com/blackbaud/skyux/commit/5ea208cd864d63927447dfc6024616316873570c))
* **sdk/testing:** retain default rules when custom overrides are assigned to `toBeAccessible` matcher ([#4682](https://github.com/blackbaud/skyux/issues/4682)) ([649ec93](https://github.com/blackbaud/skyux/commit/649ec93623e5313ea197bc62c59d767d552cf7f0))
* **sdk/testing:** visibility checks no longer ignore earlier failed rules ([#4616](https://github.com/blackbaud/skyux/issues/4616)) ([593ba9a](https://github.com/blackbaud/skyux/commit/593ba9adb5c68fc109924a3c5d7e2665dbff07de))
* **sdk/vitest:** add './package.json' to exports ([#4701](https://github.com/blackbaud/skyux/issues/4701)) ([82cccb5](https://github.com/blackbaud/skyux/commit/82cccb5271ea72cbebca8f2f0e2b374f6e4949f2))
* toolbar, filter bar, and list summary inherit container padding ([#4707](https://github.com/blackbaud/skyux/issues/4707)) ([054b5ad](https://github.com/blackbaud/skyux/commit/054b5ad26a7cb7c5723fe5c715bb94f71c74c733))

## [15.0.0-beta.2](https://github.com/blackbaud/skyux/compare/15.0.0-beta.1...15.0.0-beta.2) (2026-09-29)

### Features

* **components/charts:** graduate charts from developer preview ([#4828](https://github.com/blackbaud/skyux/issues/4828)) ([d38edb9](https://github.com/blackbaud/skyux/commit/d38edb996b2cd983f110ae96f7189cbe9e34dcdd))

### Bug Fixes

* **components/datetime:** this month calculator returns wrong end date on the 31st ([#4838](https://github.com/blackbaud/skyux/issues/4838)) ([#4843](https://github.com/blackbaud/skyux/issues/4843)) ([f34cf03](https://github.com/blackbaud/skyux/commit/f34cf03c260a2d5800527ec0ea5d9ecd25516bc0))
* **sdk/skyux-stylelint:** support underscores in custom property names for `no-invalid-sky-custom-properties` ([#4831](https://github.com/blackbaud/skyux/issues/4831)) ([#4834](https://github.com/blackbaud/skyux/issues/4834)) ([2d1524e](https://github.com/blackbaud/skyux/commit/2d1524e4794f653767d59ead3fbfc0a8d54f4b91))

## [14.22.1](https://github.com/blackbaud/skyux/compare/14.22.0...14.22.1) (2026-09-29)


### Bug Fixes

* **components/datetime:** this month calculator returns wrong end date on the 31st ([#4838](https://github.com/blackbaud/skyux/issues/4838)) ([4ac1ad0](https://github.com/blackbaud/skyux/commit/4ac1ad01810a8f792ccdcf30d5871f06787322d0))
* **sdk/skyux-eslint:** don't flag CSS custom property names as invalid sky- classnames ([#4829](https://github.com/blackbaud/skyux/issues/4829)) ([3bb2388](https://github.com/blackbaud/skyux/commit/3bb23886dca1c736e4a4091e9e13a1fd60248568))
* **sdk/skyux-stylelint:** support underscores in custom property names for `no-invalid-sky-custom-properties` ([#4831](https://github.com/blackbaud/skyux/issues/4831)) ([28e1d6b](https://github.com/blackbaud/skyux/commit/28e1d6b940ebe24591a73ea4150f89fe67a62805))

## [15.0.0-beta.1](https://github.com/blackbaud/skyux/compare/15.0.0-beta.0...15.0.0-beta.1) (2026-09-29)


### Features

* **components/tabs:** vertical tabs support the same layout options as tabs ([#4786](https://github.com/blackbaud/skyux/issues/4786)) ([e28d69b](https://github.com/blackbaud/skyux/commit/e28d69b4e4dcb5e04a0732ff5f0dab1a866cdb46))

### Bug Fixes

* **sdk/skyux-eslint:** don't flag CSS custom property names as invalid sky- classnames ([#4829](https://github.com/blackbaud/skyux/issues/4829)) ([#4839](https://github.com/blackbaud/skyux/issues/4839)) ([180a5d6](https://github.com/blackbaud/skyux/commit/180a5d670716dc2070da88fa0d0faee73a634b8e))

### Reverts

* **sdk/testing:** deprecate `expect` and `expectAsync` matchers ([#4826](https://github.com/blackbaud/skyux/issues/4826)) ([2b395eb](https://github.com/blackbaud/skyux/commit/2b395eb439c72cb007689a678fbfc53cff090ecf)), references [#4731](https://github.com/blackbaud/skyux/issues/4731)

## [15.0.0-beta.0](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.16...15.0.0-beta.0) (2026-09-24)


### Features

* **components/core:** add instrumentation to capture user events ([#4811](https://github.com/blackbaud/skyux/issues/4811)) ([#4818](https://github.com/blackbaud/skyux/issues/4818)) ([58c5072](https://github.com/blackbaud/skyux/commit/58c5072fa59adc126d23e83679d7f2f89f571adb))
* **components/icon:** resolve dark mode icon variants ([#4791](https://github.com/blackbaud/skyux/issues/4791)) ([#4799](https://github.com/blackbaud/skyux/issues/4799)) ([4a75601](https://github.com/blackbaud/skyux/commit/4a756019f8919ec7b321ded2f7a32602e38f0621))


### Bug Fixes

* **components/packages:** duplicate provider tokens in legacy-i18n-services migration ([#4816](https://github.com/blackbaud/skyux/issues/4816)) ([88c42f5](https://github.com/blackbaud/skyux/commit/88c42f5c243ffe70365fc66c9e20819091a25388)), closes [AB#4128249](https://dev.azure.com/blackbaud/Products/_workitems/edit/4128249)
* **components/toast:** links don't change color on hover ([#4787](https://github.com/blackbaud/skyux/issues/4787)) ([#4789](https://github.com/blackbaud/skyux/issues/4789)) ([970fb2d](https://github.com/blackbaud/skyux/commit/970fb2d634d2c0a54f0b2a2bfae92433c87abafd))

## [14.22.0](https://github.com/blackbaud/skyux/compare/14.21.0...14.22.0) (2026-09-24)


### Features

* **components/core:** add instrumentation to capture user events ([#4811](https://github.com/blackbaud/skyux/issues/4811)) ([cf4807b](https://github.com/blackbaud/skyux/commit/cf4807bf0bd3e8c3d86cde4e15210e79b1bd1fd5))
* **components/popovers:** document dropdown `messageStream` input ([#4802](https://github.com/blackbaud/skyux/issues/4802)) ([18ea346](https://github.com/blackbaud/skyux/commit/18ea3465975571592b67725b7d9826042f8c79fc))
## [15.0.0-alpha.16](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.15...15.0.0-alpha.16) (2026-09-24)


### ⚠ BREAKING CHANGES

* **sdk/skyux-eslint:** add `no-native-click` ESLint rule to recommended ruleset (#4807)

### Features

* **components/forms:** add `sky-button` component ([#4779](https://github.com/blackbaud/skyux/issues/4779)) ([a0b007f](https://github.com/blackbaud/skyux/commit/a0b007f46c560c17fdf23cd792fd589ec5d4a889))
* **components/layout:** undeprecate card component ([#4821](https://github.com/blackbaud/skyux/issues/4821)) ([51c8bde](https://github.com/blackbaud/skyux/commit/51c8bdee3731e7fc09300b07e6f7deea4958bf1b))
* **components/popovers:** document dropdown `messageStream` input ([#4802](https://github.com/blackbaud/skyux/issues/4802)) ([#4814](https://github.com/blackbaud/skyux/issues/4814)) ([bf279c0](https://github.com/blackbaud/skyux/commit/bf279c0dacd6252403fbd67d38471a3ea528d1d0))
* **sdk/skyux-eslint:** add `no-native-click` ESLint rule to recommended ruleset ([#4807](https://github.com/blackbaud/skyux/issues/4807)) ([e6441a1](https://github.com/blackbaud/skyux/commit/e6441a12f52f756af068d06dd6da178fba646d70))


### Bug Fixes

* **components/packages:** remove class references from TestBed.configureTestingModule imports ([#4817](https://github.com/blackbaud/skyux/issues/4817)) ([641f822](https://github.com/blackbaud/skyux/commit/641f822bd977fa71782f02373d677851c843671a)), closes [AB#4133059](https://dev.azure.com/blackbaud/Products/_workitems/edit/4133059)
* **components/theme:** default theme disabled buttons do not have interactive styles ([#4790](https://github.com/blackbaud/skyux/issues/4790)) ([85ebed6](https://github.com/blackbaud/skyux/commit/85ebed659a74c24758d8c77b7d313e56e8ffd15a))
* update design tokens for color fixes ([#4800](https://github.com/blackbaud/skyux/issues/4800)) ([#4803](https://github.com/blackbaud/skyux/issues/4803)) ([540c5eb](https://github.com/blackbaud/skyux/commit/540c5eb14deac37bf7bb3c412b9c3dd12e40b97c))

## [14.21.0](https://github.com/blackbaud/skyux/compare/14.20.1...14.21.0) (2026-09-17)


### Features

* **components/icon:** resolve dark mode icon variants ([#4791](https://github.com/blackbaud/skyux/issues/4791)) ([5ca104d](https://github.com/blackbaud/skyux/commit/5ca104dd57786af8449d26369a47afb7c91540e5))


### Bug Fixes

* **components/colorpicker:** reset an originally-empty field to empty and pristine ([#4794](https://github.com/blackbaud/skyux/issues/4794)) ([906ca8e](https://github.com/blackbaud/skyux/commit/906ca8e7f4b4c0368f29c1c721e4d6cb9be6c330)), closes [AB#4109461](https://dev.azure.com/blackbaud/Products/_workitems/edit/4109461)
* **components/toast:** links don't change color on hover ([#4787](https://github.com/blackbaud/skyux/issues/4787)) ([3a4cdaa](https://github.com/blackbaud/skyux/commit/3a4cdaa2a04f87909006ac1049fc3c32d7f67848))
* input components native controls match color scheme ([#4769](https://github.com/blackbaud/skyux/issues/4769)) ([4593389](https://github.com/blackbaud/skyux/commit/4593389c831da5252f321364d1cedd82293b5cb2))
* update design tokens for color fixes ([#4800](https://github.com/blackbaud/skyux/issues/4800)) ([57a82c8](https://github.com/blackbaud/skyux/commit/57a82c82fb19a130b9f6797f56886e858bf33fda))

## [15.0.0-alpha.15](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.14...15.0.0-alpha.15) (2026-09-17)


### Features

* **sdk/stylelint-config-skyux:** include `skyux-stylelint/no-sky-theme-imports` in recommended configuration ([#4795](https://github.com/blackbaud/skyux/issues/4795)) ([2233d71](https://github.com/blackbaud/skyux/commit/2233d71e685afca1185b8a66b8bfc8510a8dc774)), closes [AB#4125223](https://dev.azure.com/blackbaud/Products/_workitems/edit/4125223)


### Bug Fixes

* **components/colorpicker:** reset an originally-empty field to empty and pristine ([#4794](https://github.com/blackbaud/skyux/issues/4794)) ([#4797](https://github.com/blackbaud/skyux/issues/4797)) ([f3ca15a](https://github.com/blackbaud/skyux/commit/f3ca15a0a73064fb8b3e427c7bd18bac010af8a9)), closes [AB#4109461](https://dev.azure.com/blackbaud/Products/_workitems/edit/4109461)
* **components/lists:** remove repeater item extra vertical space ([#4702](https://github.com/blackbaud/skyux/issues/4702)) ([b10c528](https://github.com/blackbaud/skyux/commit/b10c528cac55a575eddddafe6ad1a89a44ed672b)), closes [AB#3648129](https://dev.azure.com/blackbaud/Products/_workitems/edit/3648129)
* **components/packages:** only add stylesheets to targets whose builder supports them ([#4792](https://github.com/blackbaud/skyux/issues/4792)) ([ba717af](https://github.com/blackbaud/skyux/commit/ba717aff01c7743abba3ae0e81d4b5da8cda6a29))

## [15.0.0-alpha.14](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.13...15.0.0-alpha.14) (2026-09-14)


### ⚠ BREAKING CHANGES

* toolbar, filter bar, and list summary inherit container padding (#4707)

### Features

* **components/packages:** remove unused references to SkySelectFieldModule during migration ([#4785](https://github.com/blackbaud/skyux/issues/4785)) ([238b8b3](https://github.com/blackbaud/skyux/commit/238b8b3d1c7fe6c1c79c5fa8a1c64044aef4852f)), closes [AB#4121843](https://dev.azure.com/blackbaud/Products/_workitems/edit/4121843)
* **sdk/testing:** deprecate `expect` and `expectAsync` matchers ([#4731](https://github.com/blackbaud/skyux/issues/4731)) ([be52060](https://github.com/blackbaud/skyux/commit/be5206028c1ec899257b7821ca7331779d447576)), closes [AB#4087927](https://dev.azure.com/blackbaud/Products/_workitems/edit/4087927)


### Bug Fixes

* **components/data-grid:** avoid NG0950 when columns are created in a loop ([#4753](https://github.com/blackbaud/skyux/issues/4753)) ([#4776](https://github.com/blackbaud/skyux/issues/4776)) ([f519f01](https://github.com/blackbaud/skyux/commit/f519f01cca675664ab6cf91a84b0d1025c6807e1))
* input components native controls match color scheme ([#4769](https://github.com/blackbaud/skyux/issues/4769)) ([#4783](https://github.com/blackbaud/skyux/issues/4783)) ([e4ada85](https://github.com/blackbaud/skyux/commit/e4ada85faf72db0dbdda0538a6eaaddd48c8f35f))
* toolbar, filter bar, and list summary inherit container padding ([#4707](https://github.com/blackbaud/skyux/issues/4707)) ([054b5ad](https://github.com/blackbaud/skyux/commit/054b5ad26a7cb7c5723fe5c715bb94f71c74c733))

## [14.20.1](https://github.com/blackbaud/skyux/compare/14.20.0...14.20.1) (2026-09-09)


### Bug Fixes

* **components/data-grid:** avoid NG0950 when columns are created in a loop ([#4753](https://github.com/blackbaud/skyux/issues/4753)) ([f679c72](https://github.com/blackbaud/skyux/commit/f679c72ea11a437f86b695e5da5cbed3f345fdc8)), closes [AB#4109298](https://dev.azure.com/blackbaud/Products/_workitems/edit/4109298) [angular/angular#59067](https://github.com/angular/angular/issues/59067)
* **components/data-grid:** include LocaleModule ([#4772](https://github.com/blackbaud/skyux/issues/4772)) ([a51d3fb](https://github.com/blackbaud/skyux/commit/a51d3fb22efad5f17d78a7d9fb8a03bc5909592a))
* **components/forms:** recalculate selection box heights when the grid becomes visible ([#4770](https://github.com/blackbaud/skyux/issues/4770)) ([92d80a2](https://github.com/blackbaud/skyux/commit/92d80a2091a95dd567a321d8ca802790d04d313e))

## [15.0.0-alpha.13](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.12...15.0.0-alpha.13) (2026-09-09)


### Bug Fixes

* **components/forms:** recalculate selection box heights when the grid becomes visible ([#4770](https://github.com/blackbaud/skyux/issues/4770)) ([#4777](https://github.com/blackbaud/skyux/issues/4777)) ([495f139](https://github.com/blackbaud/skyux/commit/495f13918f67eae2b6c996f7d35eeb078d880d07)), closes [AB#4108383](https://dev.azure.com/blackbaud/Products/_workitems/edit/4108383)
* **components/text-editor:** ensure editor area is always white ([#4756](https://github.com/blackbaud/skyux/issues/4756)) ([#4760](https://github.com/blackbaud/skyux/issues/4760)) ([fb2ff0d](https://github.com/blackbaud/skyux/commit/fb2ff0d2f7ccaf3ea8b46d4956d73ddbc94df26b))
* **sdk/skyux-stylelint:** no-deprecated-sky-scss-variables fix should handle scss namespacing ([#4758](https://github.com/blackbaud/skyux/issues/4758)) ([5ea208c](https://github.com/blackbaud/skyux/commit/5ea208cd864d63927447dfc6024616316873570c)), closes [AB#4113536](https://dev.azure.com/blackbaud/Products/_workitems/edit/4113536)

## [15.0.0-alpha.12](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.11...15.0.0-alpha.12) (2026-09-09)


### ⚠ BREAKING CHANGES

* hide fluid grid's outer margin by default and add inset input (#4674)

### Features

* add `@skyux-sdk/testing` and `@skyux-sdk/vitest` public API to manifest ([#4728](https://github.com/blackbaud/skyux/issues/4728)) ([d55def0](https://github.com/blackbaud/skyux/commit/d55def07c0be32fdad5977c431a9faba03371efe))
* **components/docs-tools:** add dark mode theme for code snippet ([#4765](https://github.com/blackbaud/skyux/issues/4765)) ([#4767](https://github.com/blackbaud/skyux/issues/4767)) ([a5ab7f6](https://github.com/blackbaud/skyux/commit/a5ab7f67f60bb4536ef08a53f198b674458ec9b2))
* hide fluid grid's outer margin by default and add inset input ([#4674](https://github.com/blackbaud/skyux/issues/4674)) ([ab00d29](https://github.com/blackbaud/skyux/commit/ab00d29c4440dfeb66d56f88ae74a3a0ea00d0db))


### Bug Fixes

* **components/ag-grid:** apply data manager sort options to the grid ([#4745](https://github.com/blackbaud/skyux/issues/4745)) ([#4751](https://github.com/blackbaud/skyux/issues/4751)) ([3dfb902](https://github.com/blackbaud/skyux/commit/3dfb902a1b8f7af9e6df91416f39e1171dc0b00f)), closes [AB#4104863](https://dev.azure.com/blackbaud/Products/_workitems/edit/4104863)
* **components/packages:** legacy resource service migrations should handle utf bom ([#4757](https://github.com/blackbaud/skyux/issues/4757)) ([7493666](https://github.com/blackbaud/skyux/commit/74936662d68664d6579b769bf6e118a14a4433a8))

## [14.20.0](https://github.com/blackbaud/skyux/compare/14.19.1...14.20.0) (2026-09-08)


### Features

* **components/docs-tools:** add dark mode theme for code snippet ([#4765](https://github.com/blackbaud/skyux/issues/4765)) ([f228dc3](https://github.com/blackbaud/skyux/commit/f228dc391314577ff667f6b7f5f911ff33cf94d7))

## [14.19.1](https://github.com/blackbaud/skyux/compare/14.19.0...14.19.1) (2026-09-08)


### Bug Fixes

* **components/ag-grid:** apply data manager sort options to the grid ([#4745](https://github.com/blackbaud/skyux/issues/4745)) ([e136be1](https://github.com/blackbaud/skyux/commit/e136be1aae3a15c3ac50e659a4f4fd0ae3780f74)), closes [AB#4104863](https://dev.azure.com/blackbaud/Products/_workitems/edit/4104863)
* **components/text-editor:** ensure editor area is always white ([#4756](https://github.com/blackbaud/skyux/issues/4756)) ([36d2b29](https://github.com/blackbaud/skyux/commit/36d2b29406b3d8dfcba79d4f10b9fbafb99f3e97))

## [15.0.0-alpha.11](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.10...15.0.0-alpha.11) (2026-09-03)


### Features

* **components/indicators:** use status color tokens for status text, links, icons ([#4736](https://github.com/blackbaud/skyux/issues/4736)) ([#4746](https://github.com/blackbaud/skyux/issues/4746)) ([d4f638d](https://github.com/blackbaud/skyux/commit/d4f638d5e5f463893ce1b4c51874b395790c8a07))


### Bug Fixes

* **components/layout:** inline delete cancel button is not transparent in dark modet in dark mode ([#4744](https://github.com/blackbaud/skyux/issues/4744)) ([#4747](https://github.com/blackbaud/skyux/issues/4747)) ([ee762e0](https://github.com/blackbaud/skyux/commit/ee762e0638c2211fd558b707d0ade37083963e9f))

## [15.0.0-alpha.10](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.9...15.0.0-alpha.10) (2026-09-02)


### Features

* **components/theme:** darken action links on hover/active in modern theme ([#4738](https://github.com/blackbaud/skyux/issues/4738)) ([#4742](https://github.com/blackbaud/skyux/issues/4742)) ([17b4bb1](https://github.com/blackbaud/skyux/commit/17b4bb1d3fe3ee7b4311b0dfb00527ffea5b2fb7))
* **components/validation:** add sky email and url signal validators ([#4685](https://github.com/blackbaud/skyux/issues/4685)) ([43c4d01](https://github.com/blackbaud/skyux/commit/43c4d0183a3bba1c3d1e36d10da64c40200bad37)), closes [#4629](https://github.com/blackbaud/skyux/issues/4629) [#4686](https://github.com/blackbaud/skyux/issues/4686) [#4687](https://github.com/blackbaud/skyux/issues/4687) [#4688](https://github.com/blackbaud/skyux/issues/4688) [#4689](https://github.com/blackbaud/skyux/issues/4689) [#4690](https://github.com/blackbaud/skyux/issues/4690) [#4691](https://github.com/blackbaud/skyux/issues/4691) [AB#4008241](https://dev.azure.com/blackbaud/Products/_workitems/edit/4008241)
* underline inline and link buttons in dark mode with standalone exceptions ([#4729](https://github.com/blackbaud/skyux/issues/4729)) ([#4729](https://github.com/blackbaud/skyux/issues/4729)) ([#4735](https://github.com/blackbaud/skyux/issues/4735)) ([4dd9902](https://github.com/blackbaud/skyux/commit/4dd9902dc609563061e0497eba4078556bcaa655))


### Bug Fixes

* **components/avatar:** use correct background colors ([#4727](https://github.com/blackbaud/skyux/issues/4727)) ([#4740](https://github.com/blackbaud/skyux/issues/4740)) ([53a4896](https://github.com/blackbaud/skyux/commit/53a48969a231b1ecbd817ffac7a5c98cd1d9e1bc))
* **components/data-manager:** getDataStateUpdates no longer drops changes when peers mutate shared state ([#4700](https://github.com/blackbaud/skyux/issues/4700)) ([#4732](https://github.com/blackbaud/skyux/issues/4732)) ([29a7872](https://github.com/blackbaud/skyux/commit/29a78727e718f685fa56e7ce187be356b373a9d8)), closes [AB#4099031](https://dev.azure.com/blackbaud/Products/_workitems/edit/4099031)
* **components/forms:** remove reference to character counter component in the input box `characterLimit` docs ([#4730](https://github.com/blackbaud/skyux/issues/4730)) ([6c846be](https://github.com/blackbaud/skyux/commit/6c846be2a5062825d9f0a7c871f11b1a4ce4fdc9))

## [14.19.0](https://github.com/blackbaud/skyux/compare/14.18.0...14.19.0) (2026-09-02)


### Features

* **components/indicators:** use status color tokens for status text, links, icons ([#4736](https://github.com/blackbaud/skyux/issues/4736)) ([932012d](https://github.com/blackbaud/skyux/commit/932012d3bbd9b20ce77e2548fd23104f798d94f3))
* **components/theme:** darken action links on hover/active in modern theme ([#4738](https://github.com/blackbaud/skyux/issues/4738)) ([8e3a2f6](https://github.com/blackbaud/skyux/commit/8e3a2f646c46096a0191f16d1d8df6d63e7a56aa))


### Bug Fixes

* **components/avatar:** use correct background colors ([#4727](https://github.com/blackbaud/skyux/issues/4727)) ([30634c1](https://github.com/blackbaud/skyux/commit/30634c19f65c8b56e23f780b6a5fc837886baa71))
* **components/layout:** inline delete cancel button is not transparent in dark modet in dark mode ([#4744](https://github.com/blackbaud/skyux/issues/4744)) ([0241607](https://github.com/blackbaud/skyux/commit/024160753d013e861b255a7c2b09ed9feda9f1dc))

## [14.18.0](https://github.com/blackbaud/skyux/compare/14.17.0...14.18.0) (2026-09-01)


### Features

* underline inline and link buttons in dark mode with standalone exceptions ([#4729](https://github.com/blackbaud/skyux/issues/4729)) ([378ac1b](https://github.com/blackbaud/skyux/commit/378ac1b7e88694bd66ee3ea82c985b397f89a9c8))


### Bug Fixes

* **components/data-manager:** getDataStateUpdates no longer drops changes when peers mutate shared state ([#4700](https://github.com/blackbaud/skyux/issues/4700)) ([ac9bb3e](https://github.com/blackbaud/skyux/commit/ac9bb3e40f9ce66af2fc9448513b188f4e790c78)), closes [AB#4099031](https://dev.azure.com/blackbaud/Products/_workitems/edit/4099031)

## [15.0.0-alpha.9](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.8...15.0.0-alpha.9) (2026-08-28)


### Features

* add sky-btn-icon-borderless-on_prominent button class ([#4683](https://github.com/blackbaud/skyux/issues/4683)) ([#4703](https://github.com/blackbaud/skyux/issues/4703)) ([05664fb](https://github.com/blackbaud/skyux/commit/05664fb49e513890aef6b03149ee64f8753579e4))
* **components/forms:** deprecate character counter component ([#4714](https://github.com/blackbaud/skyux/issues/4714)) ([380ded6](https://github.com/blackbaud/skyux/commit/380ded612829c9406a36ed8cb6df5ed2753ff20a))
* dark mode uses new `steel-grey` color scheme ([#4716](https://github.com/blackbaud/skyux/issues/4716)) ([07ab8d3](https://github.com/blackbaud/skyux/commit/07ab8d328821d22594099be870c937ff7918cfd6))


### Bug Fixes

* **components/ag-grid:** date filter widgets use grid background and focus styles, inputs use text color ([#4713](https://github.com/blackbaud/skyux/issues/4713)) ([#4717](https://github.com/blackbaud/skyux/issues/4717)) ([f285480](https://github.com/blackbaud/skyux/commit/f2854808455850bf00725822f5d7d44e33820775))
* **components/forms:** file drop link input uses input box background color in dark mode ([#4720](https://github.com/blackbaud/skyux/issues/4720)) ([#4721](https://github.com/blackbaud/skyux/issues/4721)) ([6ef1041](https://github.com/blackbaud/skyux/commit/6ef1041b75114d286d8a28b82bd50b63abc34557))
* **components/indicators:** sky-tokens no longer prevents projected content from wrapping ([#4656](https://github.com/blackbaud/skyux/issues/4656)) ([#4679](https://github.com/blackbaud/skyux/issues/4679)) ([ec987f7](https://github.com/blackbaud/skyux/commit/ec987f71d5421bcc1ea642b412c807498339a8a0))
* **components/packages:** replace `expectAsync` calls with `expect` when migrating tests to vitest ([#4723](https://github.com/blackbaud/skyux/issues/4723)) ([ed574b1](https://github.com/blackbaud/skyux/commit/ed574b1baaf312d965d00c9766266ec18321be11))
* report the underlying axe error when accessibility checks fail ([#4712](https://github.com/blackbaud/skyux/issues/4712)) ([05a7184](https://github.com/blackbaud/skyux/commit/05a7184456da82d293b089a1a0974f2f09a8839c))
* support dark mode in fluid grid code example and visual test ([#4718](https://github.com/blackbaud/skyux/issues/4718)) ([#4719](https://github.com/blackbaud/skyux/issues/4719)) ([e70a8ef](https://github.com/blackbaud/skyux/commit/e70a8ef82cd06bc947aae8c166615cd8b744255c))

## [14.17.0](https://github.com/blackbaud/skyux/compare/14.16.0...14.17.0) (2026-08-28)


### Features

* dark mode uses new `steel-grey` color scheme ([#4706](https://github.com/blackbaud/skyux/issues/4706)) ([a0e9b74](https://github.com/blackbaud/skyux/commit/a0e9b742b4a0c861ec022715428e19cb9bd6fc30))


### Bug Fixes

* **components/ag-grid:** date filter widgets use grid background and focus styles, inputs use text color ([#4713](https://github.com/blackbaud/skyux/issues/4713)) ([8464e4d](https://github.com/blackbaud/skyux/commit/8464e4d4b585d0619a417758c7de7ce53dda8e72))
* **components/forms:** file drop link input uses input box background color in dark mode ([#4720](https://github.com/blackbaud/skyux/issues/4720)) ([608ee91](https://github.com/blackbaud/skyux/commit/608ee911ce12109d5d29b5ff7faa5833f0c105bf))
* support dark mode in fluid grid code example and visual test ([#4718](https://github.com/blackbaud/skyux/issues/4718)) ([ff67f1d](https://github.com/blackbaud/skyux/commit/ff67f1dba83cea896f5babe8437850c752d3e8bd))

## [15.0.0-alpha.8](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.7...15.0.0-alpha.8) (2026-08-27)


### Features

* **components/packages:** add `migrate-karma-to-vitest` generate schematic ([#4708](https://github.com/blackbaud/skyux/issues/4708)) ([1f5ac11](https://github.com/blackbaud/skyux/commit/1f5ac11e41133ac30713d97ea0a5306d50edf10b))


### Bug Fixes

* **components/i18n:** add detailed deprecation documentation for legacy i18n services ([#4696](https://github.com/blackbaud/skyux/issues/4696)) ([621a91b](https://github.com/blackbaud/skyux/commit/621a91b49faa9876c05768bcec4d6109214c18cf))
* **sdk/vitest:** add './package.json' to exports ([#4701](https://github.com/blackbaud/skyux/issues/4701)) ([82cccb5](https://github.com/blackbaud/skyux/commit/82cccb5271ea72cbebca8f2f0e2b374f6e4949f2))

## [14.16.0](https://github.com/blackbaud/skyux/compare/14.15.1...14.16.0) (2026-08-26)


### Features

* add sky-btn-icon-borderless-on_prominent button class ([#4683](https://github.com/blackbaud/skyux/issues/4683)) ([6ac2af6](https://github.com/blackbaud/skyux/commit/6ac2af6b68e66026320f67a2509d81ea1448336a))


### Bug Fixes

* **components/indicators:** sky-tokens no longer prevents projected content from wrapping ([#4656](https://github.com/blackbaud/skyux/issues/4656)) ([44bc889](https://github.com/blackbaud/skyux/commit/44bc889bb06c492caefb1d50a4c640e673f65eb0))

## [15.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.6...15.0.0-alpha.7) (2026-08-25)


### ⚠ BREAKING CHANGES

* the recommended ESLint and Stylelint configs now enable
`no-invalid-sky-classnames` (TS and template),
`no-invalid-sky-custom-properties`,
and `no-deprecated-sky-scss-variables`.
* **components/tiles:** tile dashboard remains multi-column at the sm breakpoint (#4694)
* **sdk/testing:** retain default rules when custom overrides are assigned to `toBeAccessible` matcher (#4682)
* report unlabeled components in `prefer-label-text` rule (#4652)

### Features

* add style public API rules to recommended ESLint and Stylelint rulesets ([#4684](https://github.com/blackbaud/skyux/issues/4684)) ([ac2c696](https://github.com/blackbaud/skyux/commit/ac2c696d765efc67011be746db52281d54ff73fc)), closes [AB#3958896](https://dev.azure.com/blackbaud/Products/_workitems/edit/3958896)
* **components/tiles:** tile dashboard remains multi-column at the sm breakpoint ([#4694](https://github.com/blackbaud/skyux/issues/4694)) ([0189da9](https://github.com/blackbaud/skyux/commit/0189da9017883a5a10a016c9b9f4ff8cb0477749))
* report unlabeled components in `prefer-label-text` rule ([#4652](https://github.com/blackbaud/skyux/issues/4652)) ([7830ee9](https://github.com/blackbaud/skyux/commit/7830ee967cab9fa5b15659a000d282b5befe544c))


### Bug Fixes

* **sdk/testing:** retain default rules when custom overrides are assigned to `toBeAccessible` matcher ([#4682](https://github.com/blackbaud/skyux/issues/4682)) ([649ec93](https://github.com/blackbaud/skyux/commit/649ec93623e5313ea197bc62c59d767d552cf7f0))

## [15.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.5...15.0.0-alpha.6) (2026-08-24)


### ⚠ BREAKING CHANGES

* **components/layout:** description lists use medium stacked spacing between stacked items and do not have extra margins at the bottom of horizontal description lists (#4668)
* **components/i18n:** getString/getStrings observables no longer complete
* **sdk/testing:** deprecate `SkyAppTestUtility` and `SkyBy` testing utils (#4651)

### Features

* add `@skyux-sdk/vitest` package ([#4664](https://github.com/blackbaud/skyux/issues/4664)) ([3b0feab](https://github.com/blackbaud/skyux/commit/3b0feab4ed6d4dd563288a93d6d6e8ceaa6d72ca))
* **components/ag-grid:** add `defineSkyAgGridColDef` to validate cell editor and renderer params against cell types ([#4582](https://github.com/blackbaud/skyux/issues/4582)) ([#4657](https://github.com/blackbaud/skyux/issues/4657)) ([5a8f361](https://github.com/blackbaud/skyux/commit/5a8f361d95cb77dbbb1e4d5713900c12da13368d)), closes [AB#3928427](https://dev.azure.com/blackbaud/Products/_workitems/edit/3928427)
* **components/datetime:** set datepicker value to today when F3 is pressed ([#4662](https://github.com/blackbaud/skyux/issues/4662)) ([02f2e22](https://github.com/blackbaud/skyux/commit/02f2e2256a693af412c458b6a8aad2b93b0ffb2f)), closes [AB#4033124](https://dev.azure.com/blackbaud/Products/_workitems/edit/4033124)
* **components/i18n:** make getString/getStrings update on locale changes ([#4610](https://github.com/blackbaud/skyux/issues/4610)) ([c7765ea](https://github.com/blackbaud/skyux/commit/c7765ea4fa3ce79b9a34a6a3246c1af8e86d52da)), closes [AB#4082284](https://dev.azure.com/blackbaud/Products/_workitems/edit/4082284)
* **components/tabs:** add `tabWidth` input to vertical tabset with `auto` sizing and harness/example support ([#4410](https://github.com/blackbaud/skyux/issues/4410)) ([#4658](https://github.com/blackbaud/skyux/issues/4658)) ([5301b36](https://github.com/blackbaud/skyux/commit/5301b369e5784ab48f4e4213a71b442cf370a5f6))
* **sdk/testing:** deprecate `SkyAppTestUtility` and `SkyBy` testing utils ([#4651](https://github.com/blackbaud/skyux/issues/4651)) ([2c100e5](https://github.com/blackbaud/skyux/commit/2c100e5dd32e243fea37451890ea67f85b000793)), closes [AB#3987231](https://dev.azure.com/blackbaud/Products/_workitems/edit/3987231)


### Bug Fixes

* **components/charts:** do not skip category labels for horizontal bar charts ([#4670](https://github.com/blackbaud/skyux/issues/4670)) ([#4672](https://github.com/blackbaud/skyux/issues/4672)) ([8f5bcd0](https://github.com/blackbaud/skyux/commit/8f5bcd0606b5e86e7a0ae94889af268c8dff04bb)), closes [AB#4094199](https://dev.azure.com/blackbaud/Products/_workitems/edit/4094199)
* **components/charts:** fix horizontal bar spacing; add visual tests ([#4552](https://github.com/blackbaud/skyux/issues/4552)) ([#4659](https://github.com/blackbaud/skyux/issues/4659)) ([772c576](https://github.com/blackbaud/skyux/commit/772c5761a376881c3efac5403f91ea662ea821ee))
* **components/core:** dispatch change event during `SkyAppTestUtility.setInputValue` ([#4676](https://github.com/blackbaud/skyux/issues/4676)) ([9d9a2f1](https://github.com/blackbaud/skyux/commit/9d9a2f1c4f2705413693f9829e9bcea6d800fbf3))
* **components/layout:** description lists use medium stacked spacing between stacked items and do not have extra margins at the bottom of horizontal description lists ([#4668](https://github.com/blackbaud/skyux/issues/4668)) ([437407f](https://github.com/blackbaud/skyux/commit/437407f4414c474debd2d7f94b96426e641a4c6e))
* **components/modals:** tokenize tiled body modal background ([#4671](https://github.com/blackbaud/skyux/issues/4671)) ([#4677](https://github.com/blackbaud/skyux/issues/4677)) ([b40e519](https://github.com/blackbaud/skyux/commit/b40e5190c014a4682e016e295899dc3100fe0dd0))
* **components/router:** add documentation for exported types ([#4661](https://github.com/blackbaud/skyux/issues/4661)) ([#4669](https://github.com/blackbaud/skyux/issues/4669)) ([1c092e4](https://github.com/blackbaud/skyux/commit/1c092e4debd7b79fd1d9057432e65c2ff5a958d8)), closes [AB#4088898](https://dev.azure.com/blackbaud/Products/_workitems/edit/4088898)
* dark mode flyouts, summary action bars, and back to top bars have an edge border ([#4633](https://github.com/blackbaud/skyux/issues/4633)) ([#4667](https://github.com/blackbaud/skyux/issues/4667)) ([ff67462](https://github.com/blackbaud/skyux/commit/ff6746295ae220fdb0e4325374f44359e4f8409b))

## [14.15.1](https://github.com/blackbaud/skyux/compare/14.15.0...14.15.1) (2026-08-21)


### Bug Fixes

* **components/charts:** do not skip category labels for horizontal bar charts ([#4670](https://github.com/blackbaud/skyux/issues/4670)) ([0fbe997](https://github.com/blackbaud/skyux/commit/0fbe997ba1b6e23ef7ccfa2f4b20ad22473c19aa)), closes [AB#4094199](https://dev.azure.com/blackbaud/Products/_workitems/edit/4094199)
* **components/modals:** tokenize tiled body modal background ([#4671](https://github.com/blackbaud/skyux/issues/4671)) ([bdda7d6](https://github.com/blackbaud/skyux/commit/bdda7d6dc53cf3f6461b71e01f6dd7883dfaf214))
* **components/router:** add documentation for exported types ([#4661](https://github.com/blackbaud/skyux/issues/4661)) ([781f951](https://github.com/blackbaud/skyux/commit/781f951e3f1464b44536c07d6368dee63753f157)), closes [AB#4088898](https://dev.azure.com/blackbaud/Products/_workitems/edit/4088898)
* dark mode flyouts, summary action bars, and back to top bars have an edge border ([#4633](https://github.com/blackbaud/skyux/issues/4633)) ([447a908](https://github.com/blackbaud/skyux/commit/447a90864dba77e95c965b3593ad82695e135517))

## [14.15.0](https://github.com/blackbaud/skyux/compare/14.14.0...14.15.0) (2026-08-19)


### Features

* **components/i18n:** support non-region-specific locales for library resources ([#4648](https://github.com/blackbaud/skyux/issues/4648)) ([a5a3a6c](https://github.com/blackbaud/skyux/commit/a5a3a6cc0bd0c5d77338c9d4147f09e35b62d1f2)), closes [AB#4092222](https://dev.azure.com/blackbaud/Products/_workitems/edit/4092222)

## [15.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.4...15.0.0-alpha.5) (2026-08-19)


### ⚠ BREAKING CHANGES

* **components/modals:** remove deprecated SkyModalHeaderComponent (#4623)
* **components/forms:** remove deprecated SkyToggleSwitchLabelComponent (#4620)
* **components/select-field:** remove deprecated SkySelectFieldComponent (#4625)
* **components/forms:** remove deprecated SkyFileAttachmentLabelComponent (#4618)
* **components/layout:** remove deprecated SkyBoxHeaderComponent (#4617)
* **components/theme:** `sky-btn-disable` no longer disables pointer events (#4628)
* **sdk/testing:** visibility checks no longer ignore earlier failed rules (#4616)

### Features

* add locale-aware AG Grid text ([#4615](https://github.com/blackbaud/skyux/issues/4615)) ([af2509e](https://github.com/blackbaud/skyux/commit/af2509e3667d04f5f062b1014052b9c404994aae)), closes [AB#4082332](https://dev.azure.com/blackbaud/Products/_workitems/edit/4082332) [#200](https://github.com/blackbaud/skyux/issues/200)
* **components/forms:** remove deprecated SkyFileAttachmentLabelComponent ([#4618](https://github.com/blackbaud/skyux/issues/4618)) ([160d457](https://github.com/blackbaud/skyux/commit/160d4573f81aba59d10321ef5764dfee4e8acc11))
* **components/forms:** remove deprecated SkyToggleSwitchLabelComponent ([#4620](https://github.com/blackbaud/skyux/issues/4620)) ([b95d193](https://github.com/blackbaud/skyux/commit/b95d193399b5864c46a37456b7ef881adf8d3b69))
* **components/i18n:** support non-region-specific locales for library resources ([#4648](https://github.com/blackbaud/skyux/issues/4648)) ([#4653](https://github.com/blackbaud/skyux/issues/4653)) ([c905a82](https://github.com/blackbaud/skyux/commit/c905a821bbab1adbb5749476910b252413091018)), closes [AB#4092222](https://dev.azure.com/blackbaud/Products/_workitems/edit/4092222)
* **components/icon:** allow icon URL to be provided with injection token ([#4641](https://github.com/blackbaud/skyux/issues/4641)) ([#4655](https://github.com/blackbaud/skyux/issues/4655)) ([2eae756](https://github.com/blackbaud/skyux/commit/2eae75642c1472f10914a5f9b88fb06a822a957b)), closes [AB#4087492](https://dev.azure.com/blackbaud/Products/_workitems/edit/4087492)
* **components/layout:** remove deprecated SkyBoxHeaderComponent ([#4617](https://github.com/blackbaud/skyux/issues/4617)) ([62beb9b](https://github.com/blackbaud/skyux/commit/62beb9b2528c936e563045332ca8b476b5ae25bf))
* **components/modals:** remove deprecated SkyModalHeaderComponent ([#4623](https://github.com/blackbaud/skyux/issues/4623)) ([bd816e7](https://github.com/blackbaud/skyux/commit/bd816e7da751d8bb0f24996a99534f355fc95cb5))
* **components/select-field:** remove deprecated SkySelectFieldComponent ([#4625](https://github.com/blackbaud/skyux/issues/4625)) ([0458b51](https://github.com/blackbaud/skyux/commit/0458b51c232d406f5f49db1f100496d40b0e0ec3))
* support Angular 22.1 ([#4649](https://github.com/blackbaud/skyux/issues/4649)) ([bd95643](https://github.com/blackbaud/skyux/commit/bd956439ea9811e2501cd7d0d105a6b314091a58)), closes [AB#4008241](https://dev.azure.com/blackbaud/Products/_workitems/edit/4008241)
* tokenize the icon used by HTML select fields ([#4619](https://github.com/blackbaud/skyux/issues/4619)) ([#4622](https://github.com/blackbaud/skyux/issues/4622)) ([8fdf445](https://github.com/blackbaud/skyux/commit/8fdf4451cee3148b59bd4af58207af0279d6a215))


### Bug Fixes

* **components/forms:** make file attachment file link keyboard accessible ([#4638](https://github.com/blackbaud/skyux/issues/4638)) ([2151133](https://github.com/blackbaud/skyux/commit/2151133428aee873afa324c8f0256c3f5a674053))
* **components/indicators:** tokens use tertiary action tokens for focus-visible styles ([#4632](https://github.com/blackbaud/skyux/issues/4632)) ([#4642](https://github.com/blackbaud/skyux/issues/4642)) ([221a91d](https://github.com/blackbaud/skyux/commit/221a91db651a022a5cba4a1b12b369d60d2228d1))
* **components/lookup:** autocomplete does not clear value on blur when all values are allowed ([#4626](https://github.com/blackbaud/skyux/issues/4626)) ([#4630](https://github.com/blackbaud/skyux/issues/4630)) ([7901666](https://github.com/blackbaud/skyux/commit/7901666884bf135d5246e7eed3f03182c94a793c))
* **components/theme:** `sky-btn-disable` no longer disables pointer events ([#4628](https://github.com/blackbaud/skyux/issues/4628)) ([949894b](https://github.com/blackbaud/skyux/commit/949894bae64cdd321f71b6ad703d7954824179af))
* display toasts above all layers except the full-page wait ([#4634](https://github.com/blackbaud/skyux/issues/4634)) ([#4643](https://github.com/blackbaud/skyux/issues/4643)) ([c4a702f](https://github.com/blackbaud/skyux/commit/c4a702fbaeb46c43a783500fd2a7be658abdc625))
* **sdk/testing:** visibility checks no longer ignore earlier failed rules ([#4616](https://github.com/blackbaud/skyux/issues/4616)) ([593ba9a](https://github.com/blackbaud/skyux/commit/593ba9adb5c68fc109924a3c5d7e2665dbff07de)), closes [AB#3959363](https://dev.azure.com/blackbaud/Products/_workitems/edit/3959363)
* use menu background color for timepicker and popover ([#4644](https://github.com/blackbaud/skyux/issues/4644)) ([#4645](https://github.com/blackbaud/skyux/issues/4645)) ([9812539](https://github.com/blackbaud/skyux/commit/9812539329c45a20a128f3765207b868a042ffed))

## [14.14.0](https://github.com/blackbaud/skyux/compare/14.13.0...14.14.0) (2026-08-18)


### Features

* **components/icon:** allow icon URL to be provided with injection token ([#4641](https://github.com/blackbaud/skyux/issues/4641)) ([66bea84](https://github.com/blackbaud/skyux/commit/66bea84d3366c3b0a5e8264d1fbe327cac9dbf9f))


### Bug Fixes

* **components/forms:** make file attachment file link keyboard accessible ([#4638](https://github.com/blackbaud/skyux/issues/4638)) ([#4640](https://github.com/blackbaud/skyux/issues/4640)) ([36abf69](https://github.com/blackbaud/skyux/commit/36abf6929247771cdbd1601a1aeb499d9075c0a0))
* **components/indicators:** tokens use tertiary action tokens for focus-visible styles ([#4632](https://github.com/blackbaud/skyux/issues/4632)) ([7357932](https://github.com/blackbaud/skyux/commit/7357932b874e0069c12e2723276a1e1cf5c98a29))
* **components/theme:** `base` dark mode tokens are not overwritten by `blackbaud` light mode tokens ([#4637](https://github.com/blackbaud/skyux/issues/4637)) ([7a15a93](https://github.com/blackbaud/skyux/commit/7a15a939d7af29942d4b24f4d675a349f2442398))
* display toasts above all layers except the full-page wait ([#4634](https://github.com/blackbaud/skyux/issues/4634)) ([b59c039](https://github.com/blackbaud/skyux/commit/b59c0393025cc0ffb2e661309720ef3a6a393512))
* use menu background color for timepicker and popover ([#4644](https://github.com/blackbaud/skyux/issues/4644)) ([fa63d76](https://github.com/blackbaud/skyux/commit/fa63d7657ce3416e76ff2fc27d9df3d0bf4aa172))

## [14.13.0](https://github.com/blackbaud/skyux/compare/14.12.0...14.13.0) (2026-08-14)


### Features

* **components/lookup:** add testing method for getting a selection modal's heading text ([#4611](https://github.com/blackbaud/skyux/issues/4611)) ([a8d296c](https://github.com/blackbaud/skyux/commit/a8d296c1d96130f94312315531802eb5c815f74b))
* tokenize the icon used by HTML select fields ([#4619](https://github.com/blackbaud/skyux/issues/4619)) ([c1a05d6](https://github.com/blackbaud/skyux/commit/c1a05d6221d4c0dc1da215e5a727abe8b01abbca))


### Bug Fixes

* **components/lookup:** autocomplete does not clear value on blur when all values are allowed ([#4626](https://github.com/blackbaud/skyux/issues/4626)) ([4c08ee4](https://github.com/blackbaud/skyux/commit/4c08ee42b79fba9b6294b1004caf715ed85b6353))

## [15.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.3...15.0.0-alpha.4) (2026-08-11)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** requires
ag-grid-community/ag-grid-angular/ag-grid-enterprise 36.x.
* **components/datetime:** remove `skyTimepickerRetainInvalidValues` input (#4587)

### Features

* **components/ag-grid:** add grid testing providers and deterministic render waits ([#4577](https://github.com/blackbaud/skyux/issues/4577)) ([4dfe78c](https://github.com/blackbaud/skyux/commit/4dfe78ce43e5dd7abfb09d191b50d2f4dd827e0f))
* **components/ag-grid:** support AG Grid 36.0.0 ([#4578](https://github.com/blackbaud/skyux/issues/4578)) ([8f14302](https://github.com/blackbaud/skyux/commit/8f143022ec911d2ee69fc9e791320763fe458ae5))
* **components/config:** add respectedPreferences to theming config ([#4591](https://github.com/blackbaud/skyux/issues/4591)) ([#4595](https://github.com/blackbaud/skyux/issues/4595)) ([63bc101](https://github.com/blackbaud/skyux/commit/63bc1017b67af13572c5f80988825271f4b4b295))
* **components/datetime:** remove `skyTimepickerRetainInvalidValues` input ([#4587](https://github.com/blackbaud/skyux/issues/4587)) ([24f1e03](https://github.com/blackbaud/skyux/commit/24f1e03bb228a4d238be4234f85183542380deac)), closes [AB#3955926](https://dev.azure.com/blackbaud/Products/_workitems/edit/3955926)
* **components/lists:** add accessible single-select mode to repeater ([#4573](https://github.com/blackbaud/skyux/issues/4573)) ([e7c1d86](https://github.com/blackbaud/skyux/commit/e7c1d86743d76da9b805534486214bb418fd210c)), closes [AB#3964882](https://dev.azure.com/blackbaud/Products/_workitems/edit/3964882)
* **components/lookup:** add testing method for getting a selection modal's heading text ([#4611](https://github.com/blackbaud/skyux/issues/4611)) ([#4613](https://github.com/blackbaud/skyux/issues/4613)) ([1eaa0c6](https://github.com/blackbaud/skyux/commit/1eaa0c6997dd6cd2e22163704bf4aa61928fceca))
* **components/theme:** scrollbar colors are styled with the visual theme ([#4585](https://github.com/blackbaud/skyux/issues/4585)) ([#4594](https://github.com/blackbaud/skyux/issues/4594)) ([3fdff26](https://github.com/blackbaud/skyux/commit/3fdff26f2badf7c827d21247aa67602e6bf2b5bf))


### Bug Fixes

* **components/ag-grid:** update no-rows text ([#4604](https://github.com/blackbaud/skyux/issues/4604)) ([#4606](https://github.com/blackbaud/skyux/issues/4606)) ([fed9b80](https://github.com/blackbaud/skyux/commit/fed9b806eb351a6d1f487df0cc7160f65b6e4d1d)), closes [AB#4079651](https://dev.azure.com/blackbaud/Products/_workitems/edit/4079651)
* **components/forms:** select input options are properly styled ([#4557](https://github.com/blackbaud/skyux/issues/4557)) ([#4564](https://github.com/blackbaud/skyux/issues/4564)) ([5bce900](https://github.com/blackbaud/skyux/commit/5bce9008d685e36d48730ec5a7a69f3b9617fc21)), closes [AB#3899661](https://dev.azure.com/blackbaud/Products/_workitems/edit/3899661)
* **components/indicators:** spot illustration reflects dark mode and branding styles ([#4599](https://github.com/blackbaud/skyux/issues/4599)) ([#4603](https://github.com/blackbaud/skyux/issues/4603)) ([4d08265](https://github.com/blackbaud/skyux/commit/4d0826517fdc3dcb1154e76c6b1ab535771b4b28))
* **components/packages:** add SkyDataGrid/SkyDataGridColumn to NgModule imports when only exports referenced SkyGridModule in convert-grid-to-data-grid ([#4600](https://github.com/blackbaud/skyux/issues/4600)) ([#4602](https://github.com/blackbaud/skyux/issues/4602)) ([3a8f4f6](https://github.com/blackbaud/skyux/commit/3a8f4f608a2fe9655720ee49eafdf23b9e6fefdc))
* **components/packages:** decide SkyGridModule swap from associated templates in convert-grid-to-data-grid ([#4588](https://github.com/blackbaud/skyux/issues/4588)) ([#4590](https://github.com/blackbaud/skyux/issues/4590)) ([fa25f66](https://github.com/blackbaud/skyux/commit/fa25f660ba5f3fab45f0aa262c03349094abf28d)), closes [AB#4078208](https://dev.azure.com/blackbaud/Products/_workitems/edit/4078208)
* point dropdown docs to valid URL in JSDoc comments ([#4592](https://github.com/blackbaud/skyux/issues/4592)) ([#4605](https://github.com/blackbaud/skyux/issues/4605)) ([68a694a](https://github.com/blackbaud/skyux/commit/68a694a5946aaf6684e988d994655775d44e33e8))

## [14.12.0](https://github.com/blackbaud/skyux/compare/14.11.0...14.12.0) (2026-08-10)


### Features

* **components/ag-grid:** add `defineSkyAgGridColDef` to validate cell editor and renderer params against cell types ([#4582](https://github.com/blackbaud/skyux/issues/4582)) ([7c01fd2](https://github.com/blackbaud/skyux/commit/7c01fd2a96f3fefef0e42fc3934fd0098bf94ca5)), closes [AB#3928427](https://dev.azure.com/blackbaud/Products/_workitems/edit/3928427)


### Bug Fixes

* **components/ag-grid:** update no-rows text ([#4604](https://github.com/blackbaud/skyux/issues/4604)) ([da81925](https://github.com/blackbaud/skyux/commit/da81925b0e745e3504fd5e8543206137fbb7237b)), closes [AB#4079651](https://dev.azure.com/blackbaud/Products/_workitems/edit/4079651)
* **components/indicators:** spot illustration reflects dark mode and branding styles ([#4599](https://github.com/blackbaud/skyux/issues/4599)) ([c80de19](https://github.com/blackbaud/skyux/commit/c80de195af957667ba9600de8ad866c3c338b31e))
* **components/packages:** add SkyDataGrid/SkyDataGridColumn to NgModule imports when only exports referenced SkyGridModule in convert-grid-to-data-grid ([#4600](https://github.com/blackbaud/skyux/issues/4600)) ([f1582d0](https://github.com/blackbaud/skyux/commit/f1582d096e3f4123199beef5b0438b0e6159a349))
* point dropdown docs to valid URL in JSDoc comments ([#4592](https://github.com/blackbaud/skyux/issues/4592)) ([a6fa970](https://github.com/blackbaud/skyux/commit/a6fa97003e8f0a6645252716c501e50e2d900b83))

## [14.11.0](https://github.com/blackbaud/skyux/compare/14.10.0...14.11.0) (2026-08-05)


### Features

* **components/config:** add respectedPreferences to theming config ([#4591](https://github.com/blackbaud/skyux/issues/4591)) ([5b7c135](https://github.com/blackbaud/skyux/commit/5b7c1359cd7b9b69a68a01449c8b209882a369e1))

## [14.10.0](https://github.com/blackbaud/skyux/compare/14.9.2...14.10.0) (2026-08-05)


### Features

* **components/datetime:** add skyTimepickerRetainInvalidValues to keep invalid timepicker entries ([#4566](https://github.com/blackbaud/skyux/issues/4566)) ([35dee33](https://github.com/blackbaud/skyux/commit/35dee339380ea576078e3213426c38d563de86d7)), closes [AB#3955926](https://dev.azure.com/blackbaud/Products/_workitems/edit/3955926)
* **components/theme:** scrollbar colors are styled with the visual theme ([#4585](https://github.com/blackbaud/skyux/issues/4585)) ([db3bc67](https://github.com/blackbaud/skyux/commit/db3bc6772495798f907e2a8c990fd12377649756))


### Bug Fixes

* **components/packages:** decide SkyGridModule swap from associated templates in convert-grid-to-data-grid ([#4588](https://github.com/blackbaud/skyux/issues/4588)) ([48730c5](https://github.com/blackbaud/skyux/commit/48730c5b0b73bb12a06086c0a1e0d0d83cca157c)), closes [AB#4078208](https://dev.azure.com/blackbaud/Products/_workitems/edit/4078208)

## [15.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.2...15.0.0-alpha.3) (2026-08-05)


### ⚠ BREAKING CHANGES

* **components/packages:** add migration to remove @skyux/packages/polyfills from projects (#4555)

### Features

* **components/charts:** add bar chart component (developer preview) ([#4527](https://github.com/blackbaud/skyux/issues/4527)) ([#4544](https://github.com/blackbaud/skyux/issues/4544)) ([e3d8ff2](https://github.com/blackbaud/skyux/commit/e3d8ff273e33795f2a3cb202d1a8c7e027329b74)), closes [AB#4027719](https://dev.azure.com/blackbaud/Products/_workitems/edit/4027719)
* **components/charts:** add code examples ([#4547](https://github.com/blackbaud/skyux/issues/4547)) ([#4551](https://github.com/blackbaud/skyux/issues/4551)) ([c24fa68](https://github.com/blackbaud/skyux/commit/c24fa6862a3129eb281b4762e99b8d14e8241585)), closes [AB#4027719](https://dev.azure.com/blackbaud/Products/_workitems/edit/4027719)
* **components/charts:** add testing harnesses ([#4542](https://github.com/blackbaud/skyux/issues/4542))  ([#4546](https://github.com/blackbaud/skyux/issues/4546)) ([f2b612d](https://github.com/blackbaud/skyux/commit/f2b612deea1b0d06518ea30fd37ed5ec84854382))
* **components/core:** support masking additional edges for scrollable host clip path ([#4543](https://github.com/blackbaud/skyux/issues/4543)) ([c498e0e](https://github.com/blackbaud/skyux/commit/c498e0e0b1b8cbe2591452e2d465d12b68273f73))
* **components/packages:** add migration to remove @skyux/packages/polyfills from projects ([#4555](https://github.com/blackbaud/skyux/issues/4555)) ([960f5e6](https://github.com/blackbaud/skyux/commit/960f5e65690d5fc8f204cf0b48fbc1e6162002ac)), closes [AB#3897818](https://dev.azure.com/blackbaud/Products/_workitems/edit/3897818)


### Bug Fixes

* **components/layout:** recalculate description list responsive layout on container resize ([#4570](https://github.com/blackbaud/skyux/issues/4570)) ([#4580](https://github.com/blackbaud/skyux/issues/4580)) ([936fa4a](https://github.com/blackbaud/skyux/commit/936fa4a3e33ee1a01995e7047dc0ffb6a1b1952c)), closes [AB#4074075](https://dev.azure.com/blackbaud/Products/_workitems/edit/4074075)
* **components/layout:** tokenize page summary background color ([#4536](https://github.com/blackbaud/skyux/issues/4536)) ([#4537](https://github.com/blackbaud/skyux/issues/4537)) ([722fba2](https://github.com/blackbaud/skyux/commit/722fba26a4de87d6269fc831aa77419e4fbdd7ff))
* **components/packages:** skip sky-grid-column nested in sky-list-view-grid ([#4562](https://github.com/blackbaud/skyux/issues/4562)) ([#4569](https://github.com/blackbaud/skyux/issues/4569)) ([580ea06](https://github.com/blackbaud/skyux/commit/580ea06805240e4e533f583b9d258f7e9f1ed28f)), closes [AB#4074210](https://dev.azure.com/blackbaud/Products/_workitems/edit/4074210)
* rename docs groups to match docs URL slugs ([#4571](https://github.com/blackbaud/skyux/issues/4571)) ([#4572](https://github.com/blackbaud/skyux/issues/4572)) ([1b573f4](https://github.com/blackbaud/skyux/commit/1b573f447003d0751d7792d25a2003b1c69f84c6))

## [14.9.2](https://github.com/blackbaud/skyux/compare/14.9.1...14.9.2) (2026-08-04)


### Bug Fixes

* **components/forms:** select input options are properly styled ([#4557](https://github.com/blackbaud/skyux/issues/4557)) ([83b4726](https://github.com/blackbaud/skyux/commit/83b4726a8c624fe572c98c054895c977cb8c7ab3))
* **components/layout:** recalculate description list responsive layout on container resize ([#4570](https://github.com/blackbaud/skyux/issues/4570)) ([ef91639](https://github.com/blackbaud/skyux/commit/ef91639e6619eb2770273c029933943cc4f89dc4)), closes [AB#4074075](https://dev.azure.com/blackbaud/Products/_workitems/edit/4074075)
* **components/packages:** skip sky-grid-column nested in sky-list-view-grid ([#4562](https://github.com/blackbaud/skyux/issues/4562)) ([5ec40e1](https://github.com/blackbaud/skyux/commit/5ec40e16310e38af572bfb0c5ea475d4ebc59dc1)), closes [AB#4074210](https://dev.azure.com/blackbaud/Products/_workitems/edit/4074210)
* rename docs groups to match docs URL slugs ([#4571](https://github.com/blackbaud/skyux/issues/4571)) ([f964ee4](https://github.com/blackbaud/skyux/commit/f964ee4cd8a74626bb3fcaebddb2cf59e1aa5453))

## [14.9.1](https://github.com/blackbaud/skyux/compare/14.9.0...14.9.1) (2026-07-31)


### Bug Fixes

* **components/charts:** fix horizontal bar spacing; add visual tests ([#4552](https://github.com/blackbaud/skyux/issues/4552)) ([f33971f](https://github.com/blackbaud/skyux/commit/f33971feeca2e759313ef9a39ec286e509a34217))

## [14.9.0](https://github.com/blackbaud/skyux/compare/14.8.0...14.9.0) (2026-07-29)


### Features

* **components/charts:** add code examples ([#4547](https://github.com/blackbaud/skyux/issues/4547)) ([ea6c379](https://github.com/blackbaud/skyux/commit/ea6c37937807f4fd99ccf90a5ef6daf378b1baf1)), closes [AB#4027719](https://dev.azure.com/blackbaud/Products/_workitems/edit/4027719)

## [14.8.0](https://github.com/blackbaud/skyux/compare/14.7.0...14.8.0) (2026-07-28)


### Features

* **components/charts:** add bar chart component (developer preview) ([#4527](https://github.com/blackbaud/skyux/issues/4527)) ([c4ddd62](https://github.com/blackbaud/skyux/commit/c4ddd62c829e4a103b02963d1fc8774de00a5063)), closes [AB#4027719](https://dev.azure.com/blackbaud/Products/_workitems/edit/4027719)
* **components/charts:** add testing harnesses ([#4542](https://github.com/blackbaud/skyux/issues/4542)) ([61c3cca](https://github.com/blackbaud/skyux/commit/61c3cca649410ec45f0964cc75aec1c3f3949f21)), closes [AB#4027719](https://dev.azure.com/blackbaud/Products/_workitems/edit/4027719)
* **sdk/skyux-stylelint:** update stylelint dependency range ([#4548](https://github.com/blackbaud/skyux/issues/4548)) ([7a1ea2d](https://github.com/blackbaud/skyux/commit/7a1ea2d3fad6ece0c3bb37efcdf11458eb10b13a)), closes [AB#4068309](https://dev.azure.com/blackbaud/Products/_workitems/edit/4068309)


### Bug Fixes

* **components/layout:** tokenize page summary background color ([#4536](https://github.com/blackbaud/skyux/issues/4536)) ([ae6b0a6](https://github.com/blackbaud/skyux/commit/ae6b0a6c8fa3f8cd4a82ee185dc159fe54d4a6fe))

## [15.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.1...15.0.0-alpha.2) (2026-07-22)


### ⚠ BREAKING CHANGES

* **components/theme:** update heading 5 color to use deemphasized text color (#4533)
* **components/layout:** use number transform for fluid grid column size inputs (#4534)

### Features

* **components/layout:** use number transform for fluid grid column size inputs ([#4534](https://github.com/blackbaud/skyux/issues/4534)) ([40241aa](https://github.com/blackbaud/skyux/commit/40241aa479f8223e213653dafec942707f08f584))
* **components/popovers:** add Alt+ArrowUp/Alt+ArrowDown shortcuts to open and close popovers ([#4523](https://github.com/blackbaud/skyux/issues/4523)) ([#4529](https://github.com/blackbaud/skyux/issues/4529)) ([985dc41](https://github.com/blackbaud/skyux/commit/985dc41df2874853ba732d790010244f44cc596d)), closes [AB#4035677](https://dev.azure.com/blackbaud/Products/_workitems/edit/4035677)


### Bug Fixes

* **components/theme:** update heading 5 color to use deemphasized text color ([#4533](https://github.com/blackbaud/skyux/issues/4533)) ([fc08528](https://github.com/blackbaud/skyux/commit/fc08528f1c1f229c75053fb00257e90669b6fafe))

## [15.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/15.0.0-alpha.0...15.0.0-alpha.1) (2026-07-20)


### ⚠ BREAKING CHANGES

* update `@skyux/icons`, `axe-core`, `autonumeric`, `dompurify`, `eslint`, `marked`, `stylelint`, `typescript-eslint`, and `validator` dependencies (#4522)
* **components/pages:** Needs-attention blocks without any items are no longer displayed.

### Features

* add @skyux/charts library with basic chart wrapper (developer preview) ([#4448](https://github.com/blackbaud/skyux/issues/4448)) ([#4473](https://github.com/blackbaud/skyux/issues/4473)) ([4d56de2](https://github.com/blackbaud/skyux/commit/4d56de2bcf0f13607be9acc30e2a0f6b9b1b91ab))
* add support for `intl-tel-input@29.1.2` ([#4515](https://github.com/blackbaud/skyux/issues/4515)) ([0d94230](https://github.com/blackbaud/skyux/commit/0d942307ab609f0a5c2d2f80930f7e702f7f429a))
* **components/data-grid:** create an easy mode for data grid ([#4430](https://github.com/blackbaud/skyux/issues/4430)) ([#4486](https://github.com/blackbaud/skyux/issues/4486)) ([8a96189](https://github.com/blackbaud/skyux/commit/8a96189ec8650952a24670144dc6e56d8b64a554)), closes [AB#3942528](https://dev.azure.com/blackbaud/Products/_workitems/edit/3942528) [AB#3965849](https://dev.azure.com/blackbaud/Products/_workitems/edit/3965849)
* **components/packages:** create `convert-grid-to-data-grid` schematics ([#4488](https://github.com/blackbaud/skyux/issues/4488)) ([#4505](https://github.com/blackbaud/skyux/issues/4505)) ([4f198e5](https://github.com/blackbaud/skyux/commit/4f198e53b60480d80e2f4f970c5c05dfc305d862)), closes [AB#3677447](https://dev.azure.com/blackbaud/Products/_workitems/edit/3677447)
* **components/pages:** hide needs-attention block when empty ([#4477](https://github.com/blackbaud/skyux/issues/4477)) ([ac7da1d](https://github.com/blackbaud/skyux/commit/ac7da1d57d21b73be111c79cd1812ecbcaf4403b))
* **components/tabs:** add `tabWidth` input to sectioned form with `auto` sizing and harness/example support ([#4495](https://github.com/blackbaud/skyux/issues/4495)) ([#4496](https://github.com/blackbaud/skyux/issues/4496)) ([2a081f8](https://github.com/blackbaud/skyux/commit/2a081f8890648caa366e7ba00cc6f1970ffce0e5)), closes [AB#3934247](https://dev.azure.com/blackbaud/Products/_workitems/edit/3934247)
* update `@skyux/icons`, `axe-core`, `autonumeric`, `dompurify`, `eslint`, `marked`, `stylelint`, `typescript-eslint`, and `validator` dependencies ([#4522](https://github.com/blackbaud/skyux/issues/4522)) ([1a687cf](https://github.com/blackbaud/skyux/commit/1a687cfc0622411a44bd5e3fd8c07c6c45ceeecb))
* update design tokens to include new dark mode colors ([#4528](https://github.com/blackbaud/skyux/issues/4528)) ([#4531](https://github.com/blackbaud/skyux/issues/4531)) ([71cadbd](https://github.com/blackbaud/skyux/commit/71cadbdd92001885d7e16fa85f632146f476b477))


### Bug Fixes

* **components/ag-grid:** checkbox styles not working in dark mode ([#4507](https://github.com/blackbaud/skyux/issues/4507)) ([#4508](https://github.com/blackbaud/skyux/issues/4508)) ([f0b3a8f](https://github.com/blackbaud/skyux/commit/f0b3a8fe54df1449aae58b5ce77a52428527daf5)), closes [AB#4044305](https://dev.azure.com/blackbaud/Products/_workitems/edit/4044305)
* **components/ag-grid:** header focus ring should meet minimum contrast ratio ([#4481](https://github.com/blackbaud/skyux/issues/4481)) ([#4483](https://github.com/blackbaud/skyux/issues/4483)) ([3ea6b79](https://github.com/blackbaud/skyux/commit/3ea6b79a0ea4f1a018df0aed710f85c0b9790da6)), closes [AB#3693206](https://dev.azure.com/blackbaud/Products/_workitems/edit/3693206)
* **components/data-grid:** page not resetting to 1 when pageQueryParam is set ([#4516](https://github.com/blackbaud/skyux/issues/4516)) ([#4519](https://github.com/blackbaud/skyux/issues/4519)) ([fd730a4](https://github.com/blackbaud/skyux/commit/fd730a4fb3d337b02930b8e85478a2ffd59433ff)), closes [AB#4046789](https://dev.azure.com/blackbaud/Products/_workitems/edit/4046789)
* **components/docs-tools:** code examples in StackBlitz WebContainer preview blocked by CORP error ([#4517](https://github.com/blackbaud/skyux/issues/4517)) ([#4521](https://github.com/blackbaud/skyux/issues/4521)) ([69eee04](https://github.com/blackbaud/skyux/commit/69eee046cc0ae0d8802c7d0f18475d8e6b928683)), closes [stackblitz/webcontainer-core#2100](https://github.com/stackblitz/webcontainer-core/issues/2100) [AB#4046763](https://dev.azure.com/blackbaud/Products/_workitems/edit/4046763)
* **components/packages:** standalone schematic crash on SKY UX pipe in TestBed.configureTestingModule ([#4524](https://github.com/blackbaud/skyux/issues/4524)) ([#4525](https://github.com/blackbaud/skyux/issues/4525)) ([b2bb418](https://github.com/blackbaud/skyux/commit/b2bb41835b7bb827237a412ccfe5af51faa33121)), closes [AB#4046930](https://dev.azure.com/blackbaud/Products/_workitems/edit/4046930)
* **components/text-editor:** update `dompurify` to address a security vulnerability ([#4489](https://github.com/blackbaud/skyux/issues/4489)) ([#4490](https://github.com/blackbaud/skyux/issues/4490)) ([9f84cb8](https://github.com/blackbaud/skyux/commit/9f84cb8279f8dfe6b2199992b1e0e772e2ff94ab))

## [14.7.0](https://github.com/blackbaud/skyux/compare/14.6.2...14.7.0) (2026-07-17)


### Features

* **components/popovers:** add Alt+ArrowUp/Alt+ArrowDown shortcuts to open and close popovers ([#4523](https://github.com/blackbaud/skyux/issues/4523)) ([c42bf44](https://github.com/blackbaud/skyux/commit/c42bf442f7a5b1174491509cb4c2588cbcc44191)), closes [AB#4035677](https://dev.azure.com/blackbaud/Products/_workitems/edit/4035677)
* update design tokens to include new dark mode colors ([#4528](https://github.com/blackbaud/skyux/issues/4528)) ([c7404f1](https://github.com/blackbaud/skyux/commit/c7404f1c4da243b388b4941d88c4968696060fa6))


### Bug Fixes

* **components/packages:** standalone schematic crash on SKY UX pipe in TestBed.configureTestingModule ([#4524](https://github.com/blackbaud/skyux/issues/4524)) ([bc54ea9](https://github.com/blackbaud/skyux/commit/bc54ea9020da799d724d676b015e66953d2cca4a)), closes [AB#4046930](https://dev.azure.com/blackbaud/Products/_workitems/edit/4046930)

## [14.6.2](https://github.com/blackbaud/skyux/compare/14.6.1...14.6.2) (2026-07-14)


### Bug Fixes

* **components/data-grid:** page not resetting to 1 when pageQueryParam is set ([#4516](https://github.com/blackbaud/skyux/issues/4516)) ([3753ad9](https://github.com/blackbaud/skyux/commit/3753ad97146b76fcd20c7bccb7b7cb512b9141ed)), closes [AB#4046789](https://dev.azure.com/blackbaud/Products/_workitems/edit/4046789)
* **components/docs-tools:** code examples in StackBlitz WebContainer preview blocked by CORP error ([#4517](https://github.com/blackbaud/skyux/issues/4517)) ([dc4f911](https://github.com/blackbaud/skyux/commit/dc4f91109de19d1769de4e2044a59245cec205d2)), closes [stackblitz/webcontainer-core#2100](https://github.com/stackblitz/webcontainer-core/issues/2100) [AB#4046763](https://dev.azure.com/blackbaud/Products/_workitems/edit/4046763)

## [14.6.1](https://github.com/blackbaud/skyux/compare/14.6.0...14.6.1) (2026-07-13)


### Bug Fixes

* **components/ag-grid:** checkbox styles not working in dark mode ([#4507](https://github.com/blackbaud/skyux/issues/4507)) ([dcf4e10](https://github.com/blackbaud/skyux/commit/dcf4e108179eb8a7c51d3d1638dffe0e80dcf878)), closes [AB#4044305](https://dev.azure.com/blackbaud/Products/_workitems/edit/4044305)

## [14.6.0](https://github.com/blackbaud/skyux/compare/14.5.1...14.6.0) (2026-07-09)


### Features

* **components/packages:** create `convert-grid-to-data-grid` schematics ([#4488](https://github.com/blackbaud/skyux/issues/4488)) ([76d62ad](https://github.com/blackbaud/skyux/commit/76d62ad0cc3e43d64f2317085545e3bf4cf4247b)), closes [AB#3677447](https://dev.azure.com/blackbaud/Products/_workitems/edit/3677447)
* **components/tabs:** add `tabWidth` input to sectioned form with `auto` sizing and harness/example support ([#4495](https://github.com/blackbaud/skyux/issues/4495)) ([2197c43](https://github.com/blackbaud/skyux/commit/2197c43b02d0741b3f110295b92d4e82da72d6d0)), closes [#4410](https://github.com/blackbaud/skyux/issues/4410) [AB#3934247](https://dev.azure.com/blackbaud/Products/_workitems/edit/3934247)
* **components/tabs:** add `tabWidth` input to vertical tabset with `auto` sizing and harness/example support ([#4410](https://github.com/blackbaud/skyux/issues/4410)) ([1de7a6a](https://github.com/blackbaud/skyux/commit/1de7a6a88c06f55c54c0b7ffc6081e7d81aa2e78))

## [14.5.1](https://github.com/blackbaud/skyux/compare/14.5.0...14.5.1) (2026-07-08)


### Bug Fixes

* **components/text-editor:** update `dompurify` to address a security vulnerability ([#4489](https://github.com/blackbaud/skyux/issues/4489)) ([6eab92e](https://github.com/blackbaud/skyux/commit/6eab92e30cfaf8d6ff9d0db4a85b61dc7c43c4d6))

## [14.5.0](https://github.com/blackbaud/skyux/compare/14.4.0...14.5.0) (2026-07-07)


### Features

* **components/data-grid:** create an easy mode for data grid ([#4430](https://github.com/blackbaud/skyux/issues/4430)) ([5889648](https://github.com/blackbaud/skyux/commit/588964833091b6f1062513382e18cc7059a2c1ef)), closes [AB#3942528](https://dev.azure.com/blackbaud/Products/_workitems/edit/3942528) [AB#3965849](https://dev.azure.com/blackbaud/Products/_workitems/edit/3965849)


### Bug Fixes

* **components/ag-grid:** header focus ring should meet minimum contrast ratio ([#4481](https://github.com/blackbaud/skyux/issues/4481)) ([3063ba2](https://github.com/blackbaud/skyux/commit/3063ba2b99321affb579e19821aa5861cee90b14)), closes [AB#3693206](https://dev.azure.com/blackbaud/Products/_workitems/edit/3693206)

## [15.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/14.3.10...15.0.0-alpha.0) (2026-06-30)


### ⚠ BREAKING CHANGES

* add support for Angular 22 (#4464)

### Features

* add support for Angular 22 ([#4464](https://github.com/blackbaud/skyux/issues/4464)) ([33ec181](https://github.com/blackbaud/skyux/commit/33ec181055f2b8545f2204dcf655e82e91f8534a))


### Bug Fixes

* **components/data-manager:** do not render an empty toolbar when filter bar is the only content ([#4461](https://github.com/blackbaud/skyux/issues/4461)) ([#4462](https://github.com/blackbaud/skyux/issues/4462)) ([fdbffd7](https://github.com/blackbaud/skyux/commit/fdbffd7266da963132fca6961a28afc3b7072560)), closes [AB#4018065](https://dev.azure.com/blackbaud/Products/_workitems/edit/4018065)
* **components/phone-field:** invalid phone number error message is more generic to avoid consumer confusion ([#4444](https://github.com/blackbaud/skyux/issues/4444)) ([#4452](https://github.com/blackbaud/skyux/issues/4452)) ([0a1ff1d](https://github.com/blackbaud/skyux/commit/0a1ff1d86ae60145b7ad13910f38bcad0e037bde))
* **components/phone-field:** update format when country changes ([#4445](https://github.com/blackbaud/skyux/issues/4445)) ([#4455](https://github.com/blackbaud/skyux/issues/4455)) ([0520e5b](https://github.com/blackbaud/skyux/commit/0520e5ba8f3ff9b00756a20fb776e2c717764d18))
* **components/tabs:** fit layout tabs should not shift with hidden tabs ([#4471](https://github.com/blackbaud/skyux/issues/4471)) ([#4472](https://github.com/blackbaud/skyux/issues/4472)) ([4c6c857](https://github.com/blackbaud/skyux/commit/4c6c85723dccf9ea89984c14b628457e77cc08c8)), closes [AB#4024923](https://dev.azure.com/blackbaud/Products/_workitems/edit/4024923)
* **components/theme:** replace deprecated `clip` with `clip-path` for `sky-screen-reader-only` CSS class ([#4467](https://github.com/blackbaud/skyux/issues/4467)) ([#4469](https://github.com/blackbaud/skyux/issues/4469)) ([3f8df20](https://github.com/blackbaud/skyux/commit/3f8df200e16879b1cbf07a54ec9ca661b54d75a5))

## [14.4.0](https://github.com/blackbaud/skyux/compare/14.3.12...14.4.0) (2026-06-25)


### Features

* add `@skyux/charts` library with basic chart wrapper (developer preview) ([#4448](https://github.com/blackbaud/skyux/issues/4448)) ([a8dd85e](https://github.com/blackbaud/skyux/commit/a8dd85ecb01fd5fd241104111d5fadf9ea09f76b))


### Bug Fixes

* **components/tabs:** fit layout tabs should not shift with hidden tabs ([#4471](https://github.com/blackbaud/skyux/issues/4471)) ([9e59bca](https://github.com/blackbaud/skyux/commit/9e59bca4c94b8eaec4278c93d6d91b4182e731b7)), closes [AB#4024923](https://dev.azure.com/blackbaud/Products/_workitems/edit/4024923)
* **components/theme:** replace deprecated `clip` with `clip-path` for `sky-screen-reader-only` CSS class ([#4467](https://github.com/blackbaud/skyux/issues/4467)) ([8d8e73c](https://github.com/blackbaud/skyux/commit/8d8e73c45e5ea736d30d30b172720bed11a19597))

## [14.3.12](https://github.com/blackbaud/skyux/compare/14.3.11...14.3.12) (2026-06-16)


### Bug Fixes

* **components/data-manager:** do not render an empty toolbar when filter bar is the only content ([#4461](https://github.com/blackbaud/skyux/issues/4461)) ([d7699f2](https://github.com/blackbaud/skyux/commit/d7699f2729f04745dcbbbc0e72b9ecbec12ad1e4)), closes [AB#4018065](https://dev.azure.com/blackbaud/Products/_workitems/edit/4018065)

## [14.3.11](https://github.com/blackbaud/skyux/compare/14.3.10...14.3.11) (2026-06-16)


### Bug Fixes

* **components/phone-field:** invalid phone number error message is more generic to avoid consumer confusion ([#4444](https://github.com/blackbaud/skyux/issues/4444)) ([96f8f5e](https://github.com/blackbaud/skyux/commit/96f8f5ec56875e9731e021798ac15793a1bd0b58))
* **components/phone-field:** update format when country changes ([#4445](https://github.com/blackbaud/skyux/issues/4445)) ([a7bd99e](https://github.com/blackbaud/skyux/commit/a7bd99e0426f03035b3aecc12ee54ae1305b06ef))

## [14.3.10](https://github.com/blackbaud/skyux/compare/14.3.9...14.3.10) (2026-06-15)


### Bug Fixes

* **components/forms:** fix scenario where hint text is not associated with an input box's input between change detection cycles ([#4442](https://github.com/blackbaud/skyux/issues/4442)) ([a9ffd0b](https://github.com/blackbaud/skyux/commit/a9ffd0b1cdde22825a309068098f5847be725825))

## [14.3.9](https://github.com/blackbaud/skyux/compare/14.3.8...14.3.9) (2026-06-12)


### Bug Fixes

* **components/grids:** update grid component's sky-checkbox to use labelText ([#4436](https://github.com/blackbaud/skyux/issues/4436)) ([80ecbfd](https://github.com/blackbaud/skyux/commit/80ecbfdfb4c8b85c73e2af833b8b0245429a198a)), closes [AB#4007153](https://dev.azure.com/blackbaud/Products/_workitems/edit/4007153)

## [14.3.8](https://github.com/blackbaud/skyux/compare/14.3.7...14.3.8) (2026-06-04)


### Bug Fixes

* **components/ag-grid:** data manager column picker should not touch ag-grid selection pseudo column ([#4431](https://github.com/blackbaud/skyux/issues/4431)) ([b4acba8](https://github.com/blackbaud/skyux/commit/b4acba8cfd80e19d56f1d47666ed1e9ba854cae6)), closes [AB#3942528](https://dev.azure.com/blackbaud/Products/_workitems/edit/3942528)
* **components/lists:** list summary properly formats values when the numeric value is `0` ([#4434](https://github.com/blackbaud/skyux/issues/4434)) ([eb08f53](https://github.com/blackbaud/skyux/commit/eb08f531baab0f8dacb02ea02b4ed5d7a63975d0))

## [14.3.7](https://github.com/blackbaud/skyux/compare/14.3.6...14.3.7) (2026-05-28)


### Bug Fixes

* **components/code-examples:** ensure all `sky-input-box` usages include `labelText` ([#4428](https://github.com/blackbaud/skyux/issues/4428)) ([7559bd5](https://github.com/blackbaud/skyux/commit/7559bd53aa2270469ff80ab168e8a9c9b4a705be))
* **components/indicators:** fix public API specificity for key info value ([#4425](https://github.com/blackbaud/skyux/issues/4425)) ([0a87996](https://github.com/blackbaud/skyux/commit/0a879962f04178aff5ac655ef6e7781bf7f05600))
* **components/tiles:** register grab handle when sky-tile renders asynchronously ([#4429](https://github.com/blackbaud/skyux/issues/4429)) ([903c6cd](https://github.com/blackbaud/skyux/commit/903c6cd77835e1f1adcfcd81f277ceeb5720f447)), closes [AB#3986793](https://dev.azure.com/blackbaud/Products/_workitems/edit/3986793)

## [14.3.6](https://github.com/blackbaud/skyux/compare/14.3.5...14.3.6) (2026-05-22)


### Bug Fixes

* **components/lists:** repeater item interactions still work when reorderable is enabled ([#4423](https://github.com/blackbaud/skyux/issues/4423)) ([3f487c6](https://github.com/blackbaud/skyux/commit/3f487c6f1c8150443e5a8b04c9d513225a18c570)), closes [AB#3985462](https://dev.azure.com/blackbaud/Products/_workitems/edit/3985462)

## [14.3.5](https://github.com/blackbaud/skyux/compare/14.3.4...14.3.5) (2026-05-20)


### Bug Fixes

* **components/core:** scrollable host should continuously update clip path ([#4421](https://github.com/blackbaud/skyux/issues/4421)) ([6512bde](https://github.com/blackbaud/skyux/commit/6512bde6ed3411928fc31c58ad94ee8bae70f38f)), closes [AB#3991287](https://dev.azure.com/blackbaud/Products/_workitems/edit/3991287)

## [14.3.4](https://github.com/blackbaud/skyux/compare/14.3.3...14.3.4) (2026-05-15)


### Bug Fixes

* **components/lookup:** stop implicit tab selection in empty-search autocomplete ([#4414](https://github.com/blackbaud/skyux/issues/4414)) ([1c997df](https://github.com/blackbaud/skyux/commit/1c997dfeee9c531e6b4ac169866a95b29e2ad049))

## [14.3.3](https://github.com/blackbaud/skyux/compare/14.3.2...14.3.3) (2026-05-14)


### Bug Fixes

* **components/code-examples:** restore hard-mode input styling in character count example ([#4415](https://github.com/blackbaud/skyux/issues/4415)) ([722a496](https://github.com/blackbaud/skyux/commit/722a496f0a07f2fc85c28b195eb0b1558fcfe48e))
* **components/packages:** standalone schematic unable to read secondary entrypoints ([#4417](https://github.com/blackbaud/skyux/issues/4417)) ([d28bdd4](https://github.com/blackbaud/skyux/commit/d28bdd444604bc417bce9e915b0fb0a446d2addd))

## [14.3.2](https://github.com/blackbaud/skyux/compare/14.3.1...14.3.2) (2026-05-13)


### Bug Fixes

* **components/packages:** standalone schematic unable to read type files ([#4413](https://github.com/blackbaud/skyux/issues/4413)) ([957226c](https://github.com/blackbaud/skyux/commit/957226c8c3b2b84385176f9ebc7c5b02a25d3e65)), closes [AB#3984329](https://dev.azure.com/blackbaud/Products/_workitems/edit/3984329)
* **components/theme:** default theme public custom properties are set in root ([#4411](https://github.com/blackbaud/skyux/issues/4411)) ([1e5d61d](https://github.com/blackbaud/skyux/commit/1e5d61d2076d7086595924332118104a80f52e20))

## [14.3.1](https://github.com/blackbaud/skyux/compare/14.3.0...14.3.1) (2026-05-12)


### Bug Fixes

* **components/ag-grid:** only set currency minDigits and truncate if not set in renderer params ([#4408](https://github.com/blackbaud/skyux/issues/4408)) ([d3e0bf4](https://github.com/blackbaud/skyux/commit/d3e0bf427b4a83b9b27730611f6ee31703207fb5))
* **components/ag-grid:** row delete overlay shows when used in the bootstrap component ([#4407](https://github.com/blackbaud/skyux/issues/4407)) ([eed780a](https://github.com/blackbaud/skyux/commit/eed780a036c436b431b51fed66aec1e556997de4)), closes [AB#3972778](https://dev.azure.com/blackbaud/Products/_workitems/edit/3972778)
* **components/i18n:** update library resources schematic to only include message property ([#4405](https://github.com/blackbaud/skyux/issues/4405)) ([e41770b](https://github.com/blackbaud/skyux/commit/e41770bfc766de840dd02a6e39b964c6abd0b1d8)), closes [AB#3971960](https://dev.azure.com/blackbaud/Products/_workitems/edit/3971960)

## [14.3.0](https://github.com/blackbaud/skyux/compare/14.2.2...14.3.0) (2026-05-05)


### Features

* **sdk/testing:** duplicate jasmine matchers for vitest ([#4385](https://github.com/blackbaud/skyux/issues/4385)) ([b66a41f](https://github.com/blackbaud/skyux/commit/b66a41f73963d0fdf057c37ae293f1d49c36a424))


### Bug Fixes

* **components/ag-grid:** add keyboard commands for row selection header checkbox ([#4403](https://github.com/blackbaud/skyux/issues/4403)) ([8d6ddbf](https://github.com/blackbaud/skyux/commit/8d6ddbf6e868b5c664e350a0b96315d8961572f3)), closes [AB#3963510](https://dev.azure.com/blackbaud/Products/_workitems/edit/3963510)

## [14.2.2](https://github.com/blackbaud/skyux/compare/14.2.1...14.2.2) (2026-04-24)


### Bug Fixes

* remove deprecated classes from code examples, update lint rule class allow list ([#4399](https://github.com/blackbaud/skyux/issues/4399)) ([6fb97f7](https://github.com/blackbaud/skyux/commit/6fb97f75d617e6022d52176722173ac9caa88729))

## [14.2.1](https://github.com/blackbaud/skyux/compare/14.2.0...14.2.1) (2026-04-24)


### Bug Fixes

* **components/lookup:** repopulate input box host when `enableShowMore` changes after init ([#4396](https://github.com/blackbaud/skyux/issues/4396)) ([7d074f8](https://github.com/blackbaud/skyux/commit/7d074f8df90c73ff76cb095ae6a97fab715512b7))
* **sdk/testing:** add underscore prefix to exported private types ([#4391](https://github.com/blackbaud/skyux/issues/4391)) ([9a54496](https://github.com/blackbaud/skyux/commit/9a54496f55f3b67c79b2eb6f48db09b7b5ed9a6c))
* update design tokens to include elevation deprecated variables ([#4395](https://github.com/blackbaud/skyux/issues/4395)) ([1456bf6](https://github.com/blackbaud/skyux/commit/1456bf68b75871dc78b995dace1038942aefc83e))

## [14.2.0](https://github.com/blackbaud/skyux/compare/14.1.1...14.2.0) (2026-04-23)


### Features

* add style public API lint rules for classnames, custom properties, and SCSS variables ([#4383](https://github.com/blackbaud/skyux/issues/4383)) ([463b98e](https://github.com/blackbaud/skyux/commit/463b98ea0421fbbd3e3255ed0dc2ce83982591d4))

## [14.1.1](https://github.com/blackbaud/skyux/compare/14.1.0...14.1.1) (2026-04-22)


### Bug Fixes

* **sdk/testing:** add `typeof` guard to jasmine matcher setup ([#4387](https://github.com/blackbaud/skyux/issues/4387)) ([5b7e211](https://github.com/blackbaud/skyux/commit/5b7e2112ca1d6922ae2d8e92f0352e5eee58781e))
* **sdk/testing:** move schematics to separate package ([#4386](https://github.com/blackbaud/skyux/issues/4386)) ([9a16dfd](https://github.com/blackbaud/skyux/commit/9a16dfd288922e49269482edf0b1692431a87101))

## [14.1.0](https://github.com/blackbaud/skyux/compare/14.0.1...14.1.0) (2026-04-17)


### Features

* **sdk/testing:** add `toBeAccessible` matcher for vitest assertions ([#4219](https://github.com/blackbaud/skyux/issues/4219)) ([56dedfe](https://github.com/blackbaud/skyux/commit/56dedfe611846fc24f611725c9ee14062131781c))
* **sdk/testing:** implement `ng add` schematic for `@skyux-sdk/testing` package ([#4376](https://github.com/blackbaud/skyux/issues/4376)) ([4db0f98](https://github.com/blackbaud/skyux/commit/4db0f98c91b27261c25c735e3fb202b62f8b9044))


### Bug Fixes

* **components/ag-grid:** header checkbox uses correct indeterminate styling when using native multiselect ([#4375](https://github.com/blackbaud/skyux/issues/4375)) ([04d11f7](https://github.com/blackbaud/skyux/commit/04d11f71d1827ab3f87d14e1e1aa65d46aa0b26d))
* **components/lists:** use correct padding on active toolbar filter button ([#4373](https://github.com/blackbaud/skyux/issues/4373)) ([07974aa](https://github.com/blackbaud/skyux/commit/07974aab12be8d7e17bc6beafda99adf22a1d4a3))

## [14.0.1](https://github.com/blackbaud/skyux/compare/14.0.0...14.0.1) (2026-04-03)


### Bug Fixes

* add missing docs for `skyux-stylelint/no-sky-theme-imports` and `skyux-eslint/no-sky-selectors` rules ([#4365](https://github.com/blackbaud/skyux/issues/4365)) ([66b41b7](https://github.com/blackbaud/skyux/commit/66b41b7ac37d94eed46aae4418386e4c78442878))
* **components/i18n:** add support for `ng-packagr@21.2.2` ([#4370](https://github.com/blackbaud/skyux/issues/4370)) ([ce46200](https://github.com/blackbaud/skyux/commit/ce46200179ca65e0cf7adf4d1eeb44eab6e56575)), closes [AB#3939429](https://dev.azure.com/blackbaud/Products/_workitems/edit/3939429)

## [14.0.0](https://github.com/blackbaud/skyux/compare/14.0.0-beta.2...14.0.0) (2026-04-01)


### ⚠ BREAKING CHANGES

* drop support for Angular 20 (#4152)
* delete source for `@skyux-sdk/prettier-schematics` (#4222)
* update `google-libphonenumber` and `intl-tel-input` and localize country names in phone field and country field ([#4271](https://github.com/blackbaud/skyux/issues/4271)) ([e175ac9](https://github.com/blackbaud/skyux/commit/e175ac993952f4b1eff778a4a4a9ba5f1fcb55db))
* **components/animations:** deprecate `@skyux/animations` (#4270)
* **components/layout:** replace `@angular/animations` with CSS transitions for inline delete component (#4323)
* **components/lookup:** replace `@angular/animations` with CSS transitions for search component (#4319)
* **components/layout:** replace `@angular/animations` in text expand repeater component with CSS transitions (#4317)
* **components/layout:** replace `@angular/animations` in text expand component with CSS transitions (#4308)
* **components/inline-form:** replace `@angular/animations` with CSS transitions (#4315)
* **components/popovers:** replace `@angular/animations` with CSS transitions (#4313)
* **components/indicators:** replace `@angular/animations` in tokens component with CSS transitions (#4303)
* **components/tabs:** replace `@angular/animations` with CSS transitions (#4288)
* **components/flyout:** replace `@angular/animations` with CSS transitions (#4285)
* **components/split-view:** replace `@angular/animations` with CSS transitions (#4284)
* **sdk/skyux-eslint:** add `skyux-eslint-template/prefer-input-box` rule (#4243)
* **sdk/skyux-eslint:** modify `skyux-eslint-template/prefer-label-text` ESLint rule to require `labelText` for all `sky-input-box` implementations (#4245)
* **components/modals:** deprecate `SkyModalHeaderComponent` (#4244)
* **components/packages:** do not add `@skyux/packages/polyfills` to new SKY UX projects (#4242)
* **components/lists:** replace `dragula` with `@angular/cdk/drag-drop` (#4228)
* **components/tiles:** replace `dragula` with `@angular/cdk/drag-drop` (#4225)
* **components/grids:** replace `dragula` with `@angular/cdk/drag-drop` (#4224)


### Features

* add support for Angular 21 ([#4152](https://github.com/blackbaud/skyux/issues/4152)) ([491bf64](https://github.com/blackbaud/skyux/commit/491bf6457b2e36a46abaecca68e0d40972d5eaf8))
* delete source for `@skyux-sdk/prettier-schematics` ([#4222](https://github.com/blackbaud/skyux/issues/4222)) ([6579df0](https://github.com/blackbaud/skyux/commit/6579df0de9da832470dcabc28f441d8d245ccb0e)), closes [AB#3674220](https://dev.azure.com/blackbaud/Products/_workitems/edit/3674220)
* migrate deprecated classes and custom properties ([#4338](https://github.com/blackbaud/skyux/issues/4338)) ([a72cffa](https://github.com/blackbaud/skyux/commit/a72cffadc76f1db6838365be14186d6de51e1530))
* release 14.0.0 ([#4359](https://github.com/blackbaud/skyux/issues/4359)) ([38bb018](https://github.com/blackbaud/skyux/commit/38bb018c9df4aab831d8d693ade1771aa30d340d))
* remove deprecated styles, forward new public API ([#4329](https://github.com/blackbaud/skyux/issues/4329)) ([716d80b](https://github.com/blackbaud/skyux/commit/716d80b53101ecb273f15a208539554b793c5db0))
* update `google-libphonenumber` and `intl-tel-input` and localize country names in phone field and country field ([#4271](https://github.com/blackbaud/skyux/issues/4271)) ([e175ac9](https://github.com/blackbaud/skyux/commit/e175ac993952f4b1eff778a4a4a9ba5f1fcb55db))
* update design tokens ([#4340](https://github.com/blackbaud/skyux/issues/4340)) ([a8eb7cf](https://github.com/blackbaud/skyux/commit/a8eb7cff506e2c08796d14460c5f1df0b4c07100))
* update design tokens version ([#4344](https://github.com/blackbaud/skyux/issues/4344)) ([a0c1c1f](https://github.com/blackbaud/skyux/commit/a0c1c1f407af6ef9bc3348fc3ef324518031cc9e))
* update ng2-dragula ([#4192](https://github.com/blackbaud/skyux/issues/4192)) ([2f5b748](https://github.com/blackbaud/skyux/commit/2f5b7481302277e3a308bc16e08e6bc4df39b4fe)), closes [AB#3642976](https://dev.azure.com/blackbaud/Products/_workitems/edit/3642976) [AB#3691547](https://dev.azure.com/blackbaud/Products/_workitems/edit/3691547)
* **components/ag-grid:** support AG Grid 35.1.0 ([#4221](https://github.com/blackbaud/skyux/issues/4221)) ([41cd068](https://github.com/blackbaud/skyux/commit/41cd068af7ae82ce682a008445a80765d1417a4e))
* **components/ag-grid:** use datepicker component for column filter ([#4249](https://github.com/blackbaud/skyux/issues/4249)) ([d026f28](https://github.com/blackbaud/skyux/commit/d026f280dd4b12cae271e7836c431f99ac1a37bf)), closes [AB#3648062](https://dev.azure.com/blackbaud/Products/_workitems/edit/3648062)
* **components/animations:** deprecate `@skyux/animations` ([#4270](https://github.com/blackbaud/skyux/issues/4270)) ([ba7f9e8](https://github.com/blackbaud/skyux/commit/ba7f9e88e1e04ab13378149cc3d7df5aea89dd61))
* **components/data-manager:** filter button and modal options now deprecated ([#4277](https://github.com/blackbaud/skyux/issues/4277)) ([e630769](https://github.com/blackbaud/skyux/commit/e6307699ca42d6e8c4bc559498e9a1b05fa34ea0)), closes [AB#3611499](https://dev.azure.com/blackbaud/Products/_workitems/edit/3611499)
* **components/grids:** replace `dragula` with `@angular/cdk/drag-drop` ([#4224](https://github.com/blackbaud/skyux/issues/4224)) ([6f96cb0](https://github.com/blackbaud/skyux/commit/6f96cb0c36bb6e006fbaf6c88fb87c78b43fec7e))
* **components/lists:** deprecate filter summary ([#4307](https://github.com/blackbaud/skyux/issues/4307)) ([b5567d9](https://github.com/blackbaud/skyux/commit/b5567d96f8a6c0f52d33e1cd3dc3822224dbd1d0)), closes [AB#3611503](https://dev.azure.com/blackbaud/Products/_workitems/edit/3611503)
* **components/modals:** deprecate `SkyModalHeaderComponent` ([#4244](https://github.com/blackbaud/skyux/issues/4244)) ([5c80f39](https://github.com/blackbaud/skyux/commit/5c80f39f7ddc02bfd9fdd0fcdbabe145eeda5b75))
* **components/modals:** modal header close button is shown in modern theme ([#4265](https://github.com/blackbaud/skyux/issues/4265)) ([db2a615](https://github.com/blackbaud/skyux/commit/db2a615722cd5770dbe801867d6484c4354bcc21))
* **components/packages:** do not add `@skyux/packages/polyfills` to new SKY UX projects ([#4242](https://github.com/blackbaud/skyux/issues/4242)) ([8100400](https://github.com/blackbaud/skyux/commit/8100400d79c94a85772aec079313f91025e67011))
* **components/packages:** remove `dragula`, `ng2-dragula`, and `dom-autoscroller` if not used ([#4233](https://github.com/blackbaud/skyux/issues/4233)) ([5b41e02](https://github.com/blackbaud/skyux/commit/5b41e02a8c1ae1ecf72bc69f796ec58223175f1e)), closes [AB#3390474](https://dev.azure.com/blackbaud/Products/_workitems/edit/3390474)
* **components/text-editor:** update dompurify ([#4190](https://github.com/blackbaud/skyux/issues/4190)) ([8868e16](https://github.com/blackbaud/skyux/commit/8868e1628841f2f211e8987dff34bbcd544f9770)), closes [AB#3642976](https://dev.azure.com/blackbaud/Products/_workitems/edit/3642976) [AB#3691546](https://dev.azure.com/blackbaud/Products/_workitems/edit/3691546)
* **sdk/skyux-eslint:** add no-barrel-exports rule ([#4268](https://github.com/blackbaud/skyux/issues/4268)) ([d7a8332](https://github.com/blackbaud/skyux/commit/d7a833296bd7b856e91df7f331f3454633650627))
* **sdk/skyux-eslint:** add prefer-input-box rule ([#4243](https://github.com/blackbaud/skyux/issues/4243)) ([bed5acf](https://github.com/blackbaud/skyux/commit/bed5acf45f883aac74529510f22860097a319a4a))
* **sdk/stylelint-config-skyux:** update stylelint to 17.1.0 ([#4187](https://github.com/blackbaud/skyux/issues/4187)) ([86fafb0](https://github.com/blackbaud/skyux/commit/86fafb028ff9320c57051f722a87956cdce7d161)), closes [AB#3642976](https://github.com/blackbaud/AB/issues/3642976) [AB#3691772](https://github.com/blackbaud/AB/issues/3691772)
* **sdk/testing:** remove support for older versions of axe-core ([#4215](https://github.com/blackbaud/skyux/issues/4215)) ([410a073](https://github.com/blackbaud/skyux/commit/410a073603cba6b4a5472bfc0ddb9eb741aa5717))
* **sdk/testing:** update axe-core to 4.11.1 ([#4185](https://github.com/blackbaud/skyux/issues/4185)) ([6c3f370](https://github.com/blackbaud/skyux/commit/6c3f370c989c9068fce0779d84c6f48f31b3c8f4)), closes [AB#3642976](https://github.com/blackbaud/AB/issues/3642976) [AB#3691545](https://github.com/blackbaud/AB/issues/3691545)


### Bug Fixes

* replace static duration values with design tokens ([#4328](https://github.com/blackbaud/skyux/issues/4328)) ([77041aa](https://github.com/blackbaud/skyux/commit/77041aa2d5b9b25be1c6da720718c217f1872ed4))
* update to `@angular/build@21.2.0` ([#4266](https://github.com/blackbaud/skyux/issues/4266)) ([e2c8ec0](https://github.com/blackbaud/skyux/commit/e2c8ec0121ad403b8228b7212600a916541dd41f))
* **components/action-bars:** cache split view element refs for style cleanup on destroy ([#4326](https://github.com/blackbaud/skyux/issues/4326)) ([0a7e5b4](https://github.com/blackbaud/skyux/commit/0a7e5b4e9dd2d73614b86283929e08eae14b1943))
* **components/core:** animationend and transitionend handlers detect suppressed animations via `getComputedStyle` ([#4310](https://github.com/blackbaud/skyux/issues/4310)) ([88d7b0f](https://github.com/blackbaud/skyux/commit/88d7b0f6b178b0990bf8d59f5822658123697e0b))
* **components/core:** transition handler emits via microtask when animations disabled ([#4304](https://github.com/blackbaud/skyux/issues/4304)) ([3b9cd2d](https://github.com/blackbaud/skyux/commit/3b9cd2dab374714cb4e7a63b31e2e11dd385045e))
* **components/indicators:** replace `@angular/animations` in tokens component with CSS transitions ([#4303](https://github.com/blackbaud/skyux/issues/4303)) ([bcb9d88](https://github.com/blackbaud/skyux/commit/bcb9d88b7e67e1b22b101379ff7ba6335c67154b))
* **components/inline-form:** replace `@angular/animations` with CSS transitions ([#4315](https://github.com/blackbaud/skyux/issues/4315)) ([5254dbb](https://github.com/blackbaud/skyux/commit/5254dbb21ed18fa016e57d722c2c34f0846c1710))
* **components/layout:** replace `@angular/animations` in text expand component with CSS transitions ([#4308](https://github.com/blackbaud/skyux/issues/4308)) ([bbde359](https://github.com/blackbaud/skyux/commit/bbde3592197c88aced6c2cb747a95d63bb5093fb))
* **components/layout:** replace `@angular/animations` in text expand repeater component with CSS transitions ([#4317](https://github.com/blackbaud/skyux/issues/4317)) ([bb4a3c7](https://github.com/blackbaud/skyux/commit/bb4a3c7a74385c551547e80f1cb4e2390f4ce7ba))
* **components/layout:** replace `@angular/animations` with CSS transitions for inline delete component ([#4323](https://github.com/blackbaud/skyux/issues/4323)) ([1b94ac1](https://github.com/blackbaud/skyux/commit/1b94ac19a02a7bb99193de1292df8ef74360d31f))
* **components/lists:** remove dead-code css around disabled sort items ([#4341](https://github.com/blackbaud/skyux/issues/4341)) ([ff9d7f1](https://github.com/blackbaud/skyux/commit/ff9d7f1b2976766e30fe55edce86c2898d825153)), closes [AB#3595137](https://dev.azure.com/blackbaud/Products/_workitems/edit/3595137)
* **components/lookup:** replace `@angular/animations` with CSS transitions for search component ([#4319](https://github.com/blackbaud/skyux/issues/4319)) ([2dec706](https://github.com/blackbaud/skyux/commit/2dec706b5fd6e40c9d6fe6a5a6ccc0775971aaa5))
* **components/packages:** `replace-deprecated-css-vars-and-classes` should not modify SCSS variables ([#4348](https://github.com/blackbaud/skyux/issues/4348)) ([c9f95e7](https://github.com/blackbaud/skyux/commit/c9f95e7ca4354eb695770c7b8d47dfcfbf3c8a48))
* **components/packages:** add dragula dependencies to project-level package.json for library projects ([#4356](https://github.com/blackbaud/skyux/issues/4356)) ([5e09376](https://github.com/blackbaud/skyux/commit/5e09376f74b43a2ba2f7728d60ac8148f83d87b1))
* **components/packages:** install `ng2-dragula` if used in source code ([#4240](https://github.com/blackbaud/skyux/issues/4240)) ([f0ed850](https://github.com/blackbaud/skyux/commit/f0ed850c94caee254c2cb743c34a53dff4e6fffc))
* **components/phone-field:** remove `@angular/animations` from the phone field component ([#4321](https://github.com/blackbaud/skyux/issues/4321)) ([00051ae](https://github.com/blackbaud/skyux/commit/00051aec70b7d19082b8492c19ea3244c72e8f38))
* **components/theme:** use design tokens for duration values ([#4327](https://github.com/blackbaud/skyux/issues/4327)) ([9e842bc](https://github.com/blackbaud/skyux/commit/9e842bcad9ecb536be58691a5aa26cba246e84d7))
* **migrations:** add dragula to `allowedNonPeerDependencies` in ng-package.json ([#4357](https://github.com/blackbaud/skyux/issues/4357)) ([cd9c342](https://github.com/blackbaud/skyux/commit/cd9c3421875b28708e6a773b4e896ef1b5c4eab7))
* **sdk/skyux-eslint:** avoid creating duplicate identifiers ([#4278](https://github.com/blackbaud/skyux/issues/4278)) ([e2346a0](https://github.com/blackbaud/skyux/commit/e2346a0dcc4842972b34e40937b7d7a6c1be5c59)), closes [AB#3614172](https://dev.azure.com/blackbaud/Products/_workitems/edit/3614172)
* **sdk/skyux-eslint:** modify `skyux-eslint-template/prefer-label-text` ESLint rule to require `labelText` for all `sky-input-box` implementations ([#4245](https://github.com/blackbaud/skyux/issues/4245)) ([842e235](https://github.com/blackbaud/skyux/commit/842e235d6de47070a67889c9abb801ac21d54638))

## [14.0.0-beta.2](https://github.com/blackbaud/skyux/compare/14.0.0-beta.1...14.0.0-beta.2) (2026-04-01)


### Bug Fixes

* **migrations:** add dragula to `allowedNonPeerDependencies` in ng-package.json ([#4357](https://github.com/blackbaud/skyux/issues/4357)) ([cd9c342](https://github.com/blackbaud/skyux/commit/cd9c3421875b28708e6a773b4e896ef1b5c4eab7))

## [14.0.0-beta.1](https://github.com/blackbaud/skyux/compare/14.0.0-beta.0...14.0.0-beta.1) (2026-04-01)


### Bug Fixes

* **components/forms:** mark file attachment as `touched` on deletion ([#4343](https://github.com/blackbaud/skyux/issues/4343)) ([#4352](https://github.com/blackbaud/skyux/issues/4352)) ([0143836](https://github.com/blackbaud/skyux/commit/014383645c2c91c90da25a25641f249bd24326fc)), closes [AB#3695255](https://dev.azure.com/blackbaud/Products/_workitems/edit/3695255)
* **components/packages:** add dragula dependencies to project-level package.json for library projects ([#4356](https://github.com/blackbaud/skyux/issues/4356)) ([5e09376](https://github.com/blackbaud/skyux/commit/5e09376f74b43a2ba2f7728d60ac8148f83d87b1))

## [13.16.4](https://github.com/blackbaud/skyux/compare/13.16.3...13.16.4) (2026-03-31)


### Bug Fixes

* **components/forms:** mark file attachment as `touched` on deletion ([#4343](https://github.com/blackbaud/skyux/issues/4343)) ([7f8b13e](https://github.com/blackbaud/skyux/commit/7f8b13e76fb0f1d52a6d74c232c67eae392f7f07)), closes [AB#3695255](https://github.com/AB/issues/3695255)



## [14.0.0-beta.0](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.16...14.0.0-beta.0) (2026-03-31)


### Bug Fixes

* **components/packages:** `replace-deprecated-css-vars-and-classes` should not modify SCSS variables ([#4348](https://github.com/blackbaud/skyux/issues/4348)) ([c9f95e7](https://github.com/blackbaud/skyux/commit/c9f95e7ca4354eb695770c7b8d47dfcfbf3c8a48))

## [14.0.0-alpha.16](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.15...14.0.0-alpha.16) (2026-03-27)


### Features

* update design tokens version ([#4344](https://github.com/blackbaud/skyux/issues/4344)) ([a0c1c1f](https://github.com/blackbaud/skyux/commit/a0c1c1f407af6ef9bc3348fc3ef324518031cc9e))

## [14.0.0-alpha.15](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.14...14.0.0-alpha.15) (2026-03-26)


### Features

* migrate deprecated classes and custom properties ([#4338](https://github.com/blackbaud/skyux/issues/4338)) ([a72cffa](https://github.com/blackbaud/skyux/commit/a72cffadc76f1db6838365be14186d6de51e1530))


### Bug Fixes

* **components/lists:** remove dead-code css around disabled sort items ([#4341](https://github.com/blackbaud/skyux/issues/4341)) ([ff9d7f1](https://github.com/blackbaud/skyux/commit/ff9d7f1b2976766e30fe55edce86c2898d825153)), closes [AB#3595137](https://dev.azure.com/blackbaud/Products/_workitems/edit/3595137)

## [14.0.0-alpha.14](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.13...14.0.0-alpha.14) (2026-03-25)


### Features

* update design tokens ([#4340](https://github.com/blackbaud/skyux/issues/4340)) ([a8eb7cf](https://github.com/blackbaud/skyux/commit/a8eb7cff506e2c08796d14460c5f1df0b4c07100))


### Bug Fixes

* **components/ag-grid:** apply minimum height override to column container ([#4333](https://github.com/blackbaud/skyux/issues/4333)) ([#4335](https://github.com/blackbaud/skyux/issues/4335)) ([123c4b0](https://github.com/blackbaud/skyux/commit/123c4b094789dd70fb805b2191f574fab0f8a99a)), closes [AB#3926782](https://dev.azure.com/blackbaud/Products/_workitems/edit/3926782)

## [13.16.3](https://github.com/blackbaud/skyux/compare/13.16.2...13.16.3) (2026-03-24)


### Bug Fixes

* **components/ag-grid:** apply minimum height override to column container ([#4333](https://github.com/blackbaud/skyux/issues/4333)) ([95fc062](https://github.com/blackbaud/skyux/commit/95fc062d0c769b64ba7b0da747f2fc6ae974f2cf)), closes [AB#3926782](https://github.com/AB/issues/3926782)



## [14.0.0-alpha.13](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.12...14.0.0-alpha.13) (2026-03-23)


### Features

* remove deprecated styles, forward new public API ([#4329](https://github.com/blackbaud/skyux/issues/4329)) ([716d80b](https://github.com/blackbaud/skyux/commit/716d80b53101ecb273f15a208539554b793c5db0))

## [14.0.0-alpha.12](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.11...14.0.0-alpha.12) (2026-03-23)


### ⚠ BREAKING CHANGES

* **components/layout:** replace `@angular/animations` with CSS transitions for inline delete component (#4323)

### Bug Fixes

* **components/action-bars:** cache split view element refs for style cleanup on destroy ([#4326](https://github.com/blackbaud/skyux/issues/4326)) ([0a7e5b4](https://github.com/blackbaud/skyux/commit/0a7e5b4e9dd2d73614b86283929e08eae14b1943))
* **components/layout:** replace `@angular/animations` with CSS transitions for inline delete component ([#4323](https://github.com/blackbaud/skyux/issues/4323)) ([1b94ac1](https://github.com/blackbaud/skyux/commit/1b94ac19a02a7bb99193de1292df8ef74360d31f))
* **components/theme:** use design tokens for duration values ([#4327](https://github.com/blackbaud/skyux/issues/4327)) ([9e842bc](https://github.com/blackbaud/skyux/commit/9e842bcad9ecb536be58691a5aa26cba246e84d7))
* replace static duration values with design tokens ([#4328](https://github.com/blackbaud/skyux/issues/4328)) ([77041aa](https://github.com/blackbaud/skyux/commit/77041aa2d5b9b25be1c6da720718c217f1872ed4))

## [14.0.0-alpha.11](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.10...14.0.0-alpha.11) (2026-03-19)


### ⚠ BREAKING CHANGES

* **components/lookup:** replace `@angular/animations` with CSS transitions for search component (#4319)

### Bug Fixes

* **components/lookup:** replace `@angular/animations` with CSS transitions for search component ([#4319](https://github.com/blackbaud/skyux/issues/4319)) ([2dec706](https://github.com/blackbaud/skyux/commit/2dec706b5fd6e40c9d6fe6a5a6ccc0775971aaa5))
* **components/phone-field:** remove `@angular/animations` from the phone field component ([#4321](https://github.com/blackbaud/skyux/issues/4321)) ([00051ae](https://github.com/blackbaud/skyux/commit/00051aec70b7d19082b8492c19ea3244c72e8f38))

## [14.0.0-alpha.10](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.9...14.0.0-alpha.10) (2026-03-18)


### ⚠ BREAKING CHANGES

* **components/layout:** replace `@angular/animations` in text expand repeater component with CSS transitions (#4317)
* **components/layout:** replace `@angular/animations` in text expand component with CSS transitions (#4308)
* **components/inline-form:** replace `@angular/animations` with CSS transitions (#4315)
* **components/popovers:** replace `@angular/animations` with CSS transitions (#4313)

### Features

* **components/modals:** modal header close button is shown in modern theme ([#4265](https://github.com/blackbaud/skyux/issues/4265)) ([db2a615](https://github.com/blackbaud/skyux/commit/db2a615722cd5770dbe801867d6484c4354bcc21))


### Bug Fixes

* **components/core:** animationend and transitionend handlers detect suppressed animations via `getComputedStyle` ([#4310](https://github.com/blackbaud/skyux/issues/4310)) ([88d7b0f](https://github.com/blackbaud/skyux/commit/88d7b0f6b178b0990bf8d59f5822658123697e0b))
* **components/inline-form:** replace `@angular/animations` with CSS transitions ([#4315](https://github.com/blackbaud/skyux/issues/4315)) ([5254dbb](https://github.com/blackbaud/skyux/commit/5254dbb21ed18fa016e57d722c2c34f0846c1710))
* **components/layout:** replace `@angular/animations` in text expand component with CSS transitions ([#4308](https://github.com/blackbaud/skyux/issues/4308)) ([bbde359](https://github.com/blackbaud/skyux/commit/bbde3592197c88aced6c2cb747a95d63bb5093fb))
* **components/layout:** replace `@angular/animations` in text expand repeater component with CSS transitions ([#4317](https://github.com/blackbaud/skyux/issues/4317)) ([bb4a3c7](https://github.com/blackbaud/skyux/commit/bb4a3c7a74385c551547e80f1cb4e2390f4ce7ba))
* **components/popovers:** replace `@angular/animations` with CSS transitions ([#4313](https://github.com/blackbaud/skyux/issues/4313)) ([28088aa](https://github.com/blackbaud/skyux/commit/28088aac3e5bcfed6134629560718f0179df5f69))
* **sdk/skyux-eslint:** remove `no-barrel-exports` rule ([#4320](https://github.com/blackbaud/skyux/issues/4320)) ([73dafd6](https://github.com/blackbaud/skyux/commit/73dafd665e988d468847738a6d8f3e3a3fb22d25)), closes [AB#3614172](https://dev.azure.com/blackbaud/Products/_workitems/edit/3614172) [#4268](https://github.com/blackbaud/skyux/issues/4268)

## [14.0.0-alpha.9](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.8...14.0.0-alpha.9) (2026-03-17)


### ⚠ BREAKING CHANGES

* **components/indicators:** replace `@angular/animations` in tokens component with CSS transitions (#4303)
* **components/tabs:** replace `@angular/animations` with CSS transitions (#4288)
* **components/flyout:** replace `@angular/animations` with CSS transitions (#4285)

### Features

* **components/lists:** deprecate filter summary ([#4307](https://github.com/blackbaud/skyux/issues/4307)) ([b5567d9](https://github.com/blackbaud/skyux/commit/b5567d96f8a6c0f52d33e1cd3dc3822224dbd1d0)), closes [AB#3611503](https://dev.azure.com/blackbaud/Products/_workitems/edit/3611503)
* **components/modals:** add modal banner ([#4275](https://github.com/blackbaud/skyux/issues/4275)) ([#4280](https://github.com/blackbaud/skyux/issues/4280)) ([b186fc2](https://github.com/blackbaud/skyux/commit/b186fc26bd5f591efb33c444d01d3d040578a81d))


### Bug Fixes

* **components/core:** transition handler emits via microtask when animations disabled ([#4304](https://github.com/blackbaud/skyux/issues/4304)) ([3b9cd2d](https://github.com/blackbaud/skyux/commit/3b9cd2dab374714cb4e7a63b31e2e11dd385045e))
* **components/data-manager:** address data mutation during view updates ([#4309](https://github.com/blackbaud/skyux/issues/4309)) ([#4311](https://github.com/blackbaud/skyux/issues/4311)) ([6cadb59](https://github.com/blackbaud/skyux/commit/6cadb597e435b44ee036deb59c75e1ae83d4231b)), closes [AB#3705639](https://dev.azure.com/blackbaud/Products/_workitems/edit/3705639)
* **components/flyout:** replace `@angular/animations` with CSS transitions ([#4285](https://github.com/blackbaud/skyux/issues/4285)) ([96aa341](https://github.com/blackbaud/skyux/commit/96aa341bda2c8863550dc2fa26f619fd10b71e75))
* **components/indicators:** replace `@angular/animations` in tokens component with CSS transitions ([#4303](https://github.com/blackbaud/skyux/issues/4303)) ([bcb9d88](https://github.com/blackbaud/skyux/commit/bcb9d88b7e67e1b22b101379ff7ba6335c67154b))
* **components/tabs:** replace `@angular/animations` with CSS transitions ([#4288](https://github.com/blackbaud/skyux/issues/4288)) ([90b183b](https://github.com/blackbaud/skyux/commit/90b183b1524dbbc9bfe2a1a2e0f5c1d2aa570503))

## [13.16.2](https://github.com/blackbaud/skyux/compare/13.16.1...13.16.2) (2026-03-17)


### Bug Fixes

* **components/data-manager:** address data mutation during view updates ([#4309](https://github.com/blackbaud/skyux/issues/4309)) ([328efab](https://github.com/blackbaud/skyux/commit/328efabc7ef53c81f59db64cc8619faa3b4c033f)), closes [AB#3705639](https://github.com/AB/issues/3705639)



## [14.0.0-alpha.8](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.7...14.0.0-alpha.8) (2026-03-12)


### ⚠ BREAKING CHANGES

* **components/split-view:** replace `@angular/animations` with CSS transitions (#4284)

### Features

* **components/data-manager:** filter button and modal options now deprecated ([#4277](https://github.com/blackbaud/skyux/issues/4277)) ([e630769](https://github.com/blackbaud/skyux/commit/e6307699ca42d6e8c4bc559498e9a1b05fa34ea0)), closes [AB#3611499](https://dev.azure.com/blackbaud/Products/_workitems/edit/3611499)
* **components/indicators:** add `getNames()` method to illustration resolver service ([#4289](https://github.com/blackbaud/skyux/issues/4289)) ([#4294](https://github.com/blackbaud/skyux/issues/4294)) ([23c86cf](https://github.com/blackbaud/skyux/commit/23c86cfcb52c8769c082a4a07390f474d5344856))


### Bug Fixes

* **components/filter-bar:** filter items can be created via for loop ([#4287](https://github.com/blackbaud/skyux/issues/4287)) ([#4291](https://github.com/blackbaud/skyux/issues/4291)) ([32d567e](https://github.com/blackbaud/skyux/commit/32d567e6ac814dab7536ce590399a8960f520863))
* **components/lookup:** update search background when using expand mode fit ([#4290](https://github.com/blackbaud/skyux/issues/4290)) ([#4297](https://github.com/blackbaud/skyux/issues/4297)) ([f593ca7](https://github.com/blackbaud/skyux/commit/f593ca7cd76a7805aa5ffd8f70f724910cb61c07)), closes [AB#3647693](https://dev.azure.com/blackbaud/Products/_workitems/edit/3647693)
* **components/split-view:** replace `@angular/animations` with CSS transitions ([#4284](https://github.com/blackbaud/skyux/issues/4284)) ([607e7f5](https://github.com/blackbaud/skyux/commit/607e7f517bbe5246bd74a6cf481e2b315b522da1))

## [13.16.1](https://github.com/blackbaud/skyux/compare/13.16.0...13.16.1) (2026-03-12)


### Bug Fixes

* **components/lookup:** update search background when using expand mode fit ([#4290](https://github.com/blackbaud/skyux/issues/4290)) ([5156ff5](https://github.com/blackbaud/skyux/commit/5156ff5b4577a7970f29a23f91de7fe39e3f5994)), closes [AB#3647693](https://github.com/AB/issues/3647693)



# [13.16.0](https://github.com/blackbaud/skyux/compare/13.15.0...13.16.0) (2026-03-12)


### Bug Fixes

* **components/filter-bar:** filter items can be created via for loop ([#4287](https://github.com/blackbaud/skyux/issues/4287)) ([9f266e9](https://github.com/blackbaud/skyux/commit/9f266e9310954fda5d6897fb11d28e2b582dccf2))


### Features

* **components/indicators:** add `getNames()` method to illustration resolver service ([#4289](https://github.com/blackbaud/skyux/issues/4289)) ([a88efbc](https://github.com/blackbaud/skyux/commit/a88efbce92d99d9921696eb48efafde71ac6f8a9))



## [14.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.6...14.0.0-alpha.7) (2026-03-10)


### Bug Fixes

* **sdk/skyux-eslint:** avoid creating duplicate identifiers ([#4278](https://github.com/blackbaud/skyux/issues/4278)) ([e2346a0](https://github.com/blackbaud/skyux/commit/e2346a0dcc4842972b34e40937b7d7a6c1be5c59)), closes [AB#3614172](https://dev.azure.com/blackbaud/Products/_workitems/edit/3614172)

# [13.15.0](https://github.com/blackbaud/skyux/compare/13.14.3...13.15.0) (2026-03-10)


### Features

* **components/modals:** add modal banner ([#4275](https://github.com/blackbaud/skyux/issues/4275)) ([c6cf820](https://github.com/blackbaud/skyux/commit/c6cf820017fcb46232234cba0d06011af620b54d))



## [14.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.5...14.0.0-alpha.6) (2026-03-10)


### ⚠ BREAKING CHANGES

* **components/animations:** deprecate `@skyux/animations` (#4270)
* Along with changes in `google-libphonenumber` and `intl-tel-input`, country names are now localized in the country field and phone field components.

### Features

* **components/animations:** deprecate `@skyux/animations` ([#4270](https://github.com/blackbaud/skyux/issues/4270)) ([ba7f9e8](https://github.com/blackbaud/skyux/commit/ba7f9e88e1e04ab13378149cc3d7df5aea89dd61))
* update `google-libphonenumber` and `intl-tel-input` and localize country names in phone field and country field ([#4271](https://github.com/blackbaud/skyux/issues/4271)) ([e175ac9](https://github.com/blackbaud/skyux/commit/e175ac993952f4b1eff778a4a4a9ba5f1fcb55db))

## [13.14.3](https://github.com/blackbaud/skyux/compare/13.14.2...13.14.3) (2026-03-03)


### Bug Fixes

* update to `@angular/build@20.3.18` ([#4255](https://github.com/blackbaud/skyux/issues/4255)) ([f822ac9](https://github.com/blackbaud/skyux/commit/f822ac986316791797bb1a5019bcd1d967c2eb96))



## [14.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.4...14.0.0-alpha.5) (2026-03-05)


### ⚠ BREAKING CHANGES

* **sdk/skyux-eslint:** add no-barrel-exports rule (#4268)

### Features

* **components/ag-grid:** use datepicker component for column filter ([#4249](https://github.com/blackbaud/skyux/issues/4249)) ([d026f28](https://github.com/blackbaud/skyux/commit/d026f280dd4b12cae271e7836c431f99ac1a37bf)), closes [AB#3648062](https://dev.azure.com/blackbaud/Products/_workitems/edit/3648062)
* **sdk/skyux-eslint:** add no-barrel-exports rule ([#4268](https://github.com/blackbaud/skyux/issues/4268)) ([d7a8332](https://github.com/blackbaud/skyux/commit/d7a833296bd7b856e91df7f331f3454633650627))


### Bug Fixes

* update to `@angular/build@21.2.0` ([#4266](https://github.com/blackbaud/skyux/issues/4266)) ([e2c8ec0](https://github.com/blackbaud/skyux/commit/e2c8ec0121ad403b8228b7212600a916541dd41f))

## [14.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.3...14.0.0-alpha.4) (2026-03-03)


### ⚠ BREAKING CHANGES

* **sdk/skyux-eslint:** add prefer-input-box rule (#4243)
* **sdk/skyux-eslint:** modify `skyux-eslint-template/prefer-label-text` ESLint rule to require `labelText` for all `sky-input-box` implementations (#4245)
* **components/modals:** deprecate `SkyModalHeaderComponent` (#4244)

### Features

* **components/modals:** deprecate `SkyModalHeaderComponent` ([#4244](https://github.com/blackbaud/skyux/issues/4244)) ([5c80f39](https://github.com/blackbaud/skyux/commit/5c80f39f7ddc02bfd9fdd0fcdbabe145eeda5b75))
* **sdk/skyux-eslint:** add prefer-input-box rule ([#4243](https://github.com/blackbaud/skyux/issues/4243)) ([bed5acf](https://github.com/blackbaud/skyux/commit/bed5acf45f883aac74529510f22860097a319a4a))


### Bug Fixes

* **sdk/skyux-eslint:** modify `skyux-eslint-template/prefer-label-text` ESLint rule to require `labelText` for all `sky-input-box` implementations ([#4245](https://github.com/blackbaud/skyux/issues/4245)) ([842e235](https://github.com/blackbaud/skyux/commit/842e235d6de47070a67889c9abb801ac21d54638))

## [13.14.2](https://github.com/blackbaud/skyux/compare/13.14.1...13.14.2) (2026-02-25)


### Bug Fixes

* **components/list-builder:** stop overriding dropdown button padding ([#4181](https://github.com/blackbaud/skyux/issues/4181)) ([ca99b56](https://github.com/blackbaud/skyux/commit/ca99b56c2bcc3f208fbaec31cd49c3bb30067216))
* **components/lookup:** lookup and selections modals use correct footer button spacing in modern theme ([#4229](https://github.com/blackbaud/skyux/issues/4229)) ([6453f81](https://github.com/blackbaud/skyux/commit/6453f81286687035440e68106dfc9f2762c2dc7e)), closes [AB#3704526](https://github.com/AB/issues/3704526)
* use accessible text colors via design tokens update ([#4234](https://github.com/blackbaud/skyux/issues/4234)) ([ade98fb](https://github.com/blackbaud/skyux/commit/ade98fbf5cbc97bb103b8aa17daf51ee44d7c2f0))



## [14.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.2...14.0.0-alpha.3) (2026-02-25)


### ⚠ BREAKING CHANGES

* **components/packages:** do not add `@skyux/packages/polyfills` to new SKY UX projects (#4242)
* **components/ag-grid:** support AG Grid 35.1.0 (#4221)

### Features

* **components/ag-grid:** support AG Grid 35.1.0 ([#4221](https://github.com/blackbaud/skyux/issues/4221)) ([41cd068](https://github.com/blackbaud/skyux/commit/41cd068af7ae82ce682a008445a80765d1417a4e))
* **components/packages:** do not add `@skyux/packages/polyfills` to new SKY UX projects ([#4242](https://github.com/blackbaud/skyux/issues/4242)) ([8100400](https://github.com/blackbaud/skyux/commit/8100400d79c94a85772aec079313f91025e67011))


### Bug Fixes

* **components/packages:** install `ng2-dragula` if used in source code ([#4240](https://github.com/blackbaud/skyux/issues/4240)) ([f0ed850](https://github.com/blackbaud/skyux/commit/f0ed850c94caee254c2cb743c34a53dff4e6fffc))

## [14.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.1...14.0.0-alpha.2) (2026-02-24)


### ⚠ BREAKING CHANGES

* **components/lists:** replace `dragula` with `@angular/cdk/drag-drop` (#4228)
* **components/tiles:** replace `dragula` with `@angular/cdk/drag-drop` (#4225)
* delete source for `@skyux-sdk/prettier-schematics` (#4222)
* **components/grids:** replace `dragula` with `@angular/cdk/drag-drop` (#4224)

### Features

* **components/grids:** replace `dragula` with `@angular/cdk/drag-drop` ([#4224](https://github.com/blackbaud/skyux/issues/4224)) ([6f96cb0](https://github.com/blackbaud/skyux/commit/6f96cb0c36bb6e006fbaf6c88fb87c78b43fec7e))
* **components/lists:** replace `dragula` with `@angular/cdk/drag-drop` ([#4228](https://github.com/blackbaud/skyux/issues/4228)) ([fd18fcb](https://github.com/blackbaud/skyux/commit/fd18fcbc2d2a27ce1f197c977e3245f3eaec3dfc)), closes [AB#3390474](https://dev.azure.com/blackbaud/Products/_workitems/edit/3390474)
* **components/packages:** remove `dragula`, `ng2-dragula`, and `dom-autoscroller` if not used ([#4233](https://github.com/blackbaud/skyux/issues/4233)) ([5b41e02](https://github.com/blackbaud/skyux/commit/5b41e02a8c1ae1ecf72bc69f796ec58223175f1e)), closes [AB#3390474](https://dev.azure.com/blackbaud/Products/_workitems/edit/3390474)
* **components/text-editor:** update dompurify ([#4190](https://github.com/blackbaud/skyux/issues/4190)) ([8868e16](https://github.com/blackbaud/skyux/commit/8868e1628841f2f211e8987dff34bbcd544f9770)), closes [AB#3642976](https://dev.azure.com/blackbaud/Products/_workitems/edit/3642976) [AB#3691546](https://dev.azure.com/blackbaud/Products/_workitems/edit/3691546)
* **components/tiles:** replace `dragula` with `@angular/cdk/drag-drop` ([#4225](https://github.com/blackbaud/skyux/issues/4225)) ([d8a7eb1](https://github.com/blackbaud/skyux/commit/d8a7eb1dad802f9e0290a75ee0f4f5e368e87b21)), closes [AB#3390474](https://dev.azure.com/blackbaud/Products/_workitems/edit/3390474)
* delete source for `@skyux-sdk/prettier-schematics` ([#4222](https://github.com/blackbaud/skyux/issues/4222)) ([6579df0](https://github.com/blackbaud/skyux/commit/6579df0de9da832470dcabc28f441d8d245ccb0e)), closes [AB#3674220](https://dev.azure.com/blackbaud/Products/_workitems/edit/3674220)
* **sdk/testing:** remove support for older versions of axe-core ([#4215](https://github.com/blackbaud/skyux/issues/4215)) ([410a073](https://github.com/blackbaud/skyux/commit/410a073603cba6b4a5472bfc0ddb9eb741aa5717))
* update ng2-dragula ([#4192](https://github.com/blackbaud/skyux/issues/4192)) ([2f5b748](https://github.com/blackbaud/skyux/commit/2f5b7481302277e3a308bc16e08e6bc4df39b4fe)), closes [AB#3642976](https://dev.azure.com/blackbaud/Products/_workitems/edit/3642976) [AB#3691547](https://dev.azure.com/blackbaud/Products/_workitems/edit/3691547)


### Bug Fixes

* **components/action-bars:** default theme summary action bar secondary action button dropdown uses correct button class ([#4188](https://github.com/blackbaud/skyux/issues/4188)) ([#4193](https://github.com/blackbaud/skyux/issues/4193)) ([bc8ede1](https://github.com/blackbaud/skyux/commit/bc8ede1505bab528fc25ddad6faea46c38c3497b)), closes [AB#3696493](https://dev.azure.com/blackbaud/Products/_workitems/edit/3696493)
* **components/data-manager:** set docked data manager to be `inset`  ([#4180](https://github.com/blackbaud/skyux/issues/4180)) ([#4186](https://github.com/blackbaud/skyux/issues/4186)) ([0281ca1](https://github.com/blackbaud/skyux/commit/0281ca1f70804b1922786b711fae90325f082dc7)), closes [AB#3689062](https://dev.azure.com/blackbaud/Products/_workitems/edit/3689062)
* **components/filter-bar:** recast filter value type as interface for documentation parsing ([#4202](https://github.com/blackbaud/skyux/issues/4202)) ([#4203](https://github.com/blackbaud/skyux/issues/4203)) ([2344664](https://github.com/blackbaud/skyux/commit/2344664241c5ace8adc7231db59db45392fbccb0))
* **components/forms:** select inputs have proper text overflow and right padding ([#4168](https://github.com/blackbaud/skyux/issues/4168)) ([#4194](https://github.com/blackbaud/skyux/issues/4194)) ([7e04020](https://github.com/blackbaud/skyux/commit/7e04020fa8bf8cecec67a2ab4d56d66c6a3e7797)), closes [AB#3673505](https://dev.azure.com/blackbaud/Products/_workitems/edit/3673505)
* **components/list-builder:** stop overriding dropdown button padding ([#4181](https://github.com/blackbaud/skyux/issues/4181)) ([#4217](https://github.com/blackbaud/skyux/issues/4217)) ([695f7d6](https://github.com/blackbaud/skyux/commit/695f7d6eb141539f7da289879afd0a17e9fdf8b1))
* **components/lookup:** lookup and selections modals use correct footer button spacing in modern theme ([#4229](https://github.com/blackbaud/skyux/issues/4229)) ([#4230](https://github.com/blackbaud/skyux/issues/4230)) ([401f83e](https://github.com/blackbaud/skyux/commit/401f83e7a8a332a48077a1e88c90eeaa9de22a82)), closes [AB#3704526](https://dev.azure.com/blackbaud/Products/_workitems/edit/3704526)
* run check-workspace on release pr ([#4210](https://github.com/blackbaud/skyux/issues/4210)) ([#4213](https://github.com/blackbaud/skyux/issues/4213)) ([823d2c8](https://github.com/blackbaud/skyux/commit/823d2c81acefb6aaaad8a97a2e5cac22ca1e8b31)), closes [AB#3647615](https://dev.azure.com/blackbaud/Products/_workitems/edit/3647615)
* use accessible text colors via design tokens update ([#4234](https://github.com/blackbaud/skyux/issues/4234)) ([#4236](https://github.com/blackbaud/skyux/issues/4236)) ([7732ede](https://github.com/blackbaud/skyux/commit/7732ede2433cd2d6891ce2d7d1709f13c5d0b3eb))

## [13.14.1](https://github.com/blackbaud/skyux/compare/13.14.0...13.14.1) (2026-02-12)


### Bug Fixes

* run check-workspace on release pr ([#4210](https://github.com/blackbaud/skyux/issues/4210)) ([62908b6](https://github.com/blackbaud/skyux/commit/62908b6ee6d16dc63d12e009a1e850984e66cf18)), closes [AB#3647615](https://github.com/AB/issues/3647615)



# [13.14.0](https://github.com/blackbaud/skyux/compare/13.13.0...13.14.0) (2026-02-12)


### Bug Fixes

* **components/filter-bar:** recast filter value type as interface for documentation parsing ([#4202](https://github.com/blackbaud/skyux/issues/4202)) ([cc87b2c](https://github.com/blackbaud/skyux/commit/cc87b2c5dced44a52852c8ee3e4b7345a23c550f))


### Features

* **components/theme:** update design tokens to 4.3.0 ([#4208](https://github.com/blackbaud/skyux/issues/4208)) ([ceebf95](https://github.com/blackbaud/skyux/commit/ceebf957853810d3fc24739fee9bfca644d0f386))



# [13.13.0](https://github.com/blackbaud/skyux/compare/13.12.0...13.13.0) (2026-02-05)


### Bug Fixes

* **components/action-bars:** default theme summary action bar secondary action button dropdown uses correct button class ([#4188](https://github.com/blackbaud/skyux/issues/4188)) ([89beb76](https://github.com/blackbaud/skyux/commit/89beb76cfa1deb78e09c0dca40ac33bddf604a78)), closes [AB#3696493](https://github.com/AB/issues/3696493)
* **components/data-manager:** set docked data manager to be `inset`  ([#4180](https://github.com/blackbaud/skyux/issues/4180)) ([7e7a9ae](https://github.com/blackbaud/skyux/commit/7e7a9ae07a9f2c3fca89291f01c081979d33f57c)), closes [AB#3689062](https://github.com/AB/issues/3689062)
* **components/filter-bar:** ensure order of selected filters remains constant ([#4158](https://github.com/blackbaud/skyux/issues/4158)) ([a233c63](https://github.com/blackbaud/skyux/commit/a233c63bf8d516b49636a5f8a6649f2f7791b6a5))
* **components/forms:** select inputs have proper text overflow and right padding ([#4168](https://github.com/blackbaud/skyux/issues/4168)) ([85d3357](https://github.com/blackbaud/skyux/commit/85d3357a787217ed0a9e875fe791c51d998d23fd)), closes [AB#3673505](https://github.com/AB/issues/3673505)
* **components/indicators:** use correct info icon matte token ([#4161](https://github.com/blackbaud/skyux/issues/4161)) ([3b4fe65](https://github.com/blackbaud/skyux/commit/3b4fe652a60f6103b4241e239129cb2b1c4a3963))


### Features

* **components/filter-bar:** extend generics for filter types in filter items ([#4175](https://github.com/blackbaud/skyux/issues/4175)) ([1a2e08c](https://github.com/blackbaud/skyux/commit/1a2e08cca87e6ffbb2ff031544fdc9da0bc75137))
* **components/pages:** modal link list items may provide a click handler ([#4169](https://github.com/blackbaud/skyux/issues/4169)) ([0f9bb8e](https://github.com/blackbaud/skyux/commit/0f9bb8e6b79764b5e32fce611de1caf17389b383)), closes [AB#3682483](https://github.com/AB/issues/3682483)



## [14.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/14.0.0-alpha.0...14.0.0-alpha.1) (2026-02-04)


### Features

* **components/filter-bar:** extend generics for filter types in filter items ([#4175](https://github.com/blackbaud/skyux/issues/4175)) ([#4182](https://github.com/blackbaud/skyux/issues/4182)) ([8278d17](https://github.com/blackbaud/skyux/commit/8278d17f5063c5c306d441cbdb033498cb615112))
* **components/pages:** modal link list items may provide a click handler ([#4169](https://github.com/blackbaud/skyux/issues/4169)) ([#4170](https://github.com/blackbaud/skyux/issues/4170)) ([76e6d4d](https://github.com/blackbaud/skyux/commit/76e6d4da9528f546be1c536514becd1553a8bb2e)), closes [AB#3682483](https://github.com/blackbaud/AB/issues/3682483)
* **sdk/stylelint-config-skyux:** update stylelint to 17.1.0 ([#4187](https://github.com/blackbaud/skyux/issues/4187)) ([86fafb0](https://github.com/blackbaud/skyux/commit/86fafb028ff9320c57051f722a87956cdce7d161)), closes [AB#3642976](https://github.com/blackbaud/AB/issues/3642976) [AB#3691772](https://github.com/blackbaud/AB/issues/3691772)
* **sdk/testing:** update axe-core to 4.11.1 ([#4185](https://github.com/blackbaud/skyux/issues/4185)) ([6c3f370](https://github.com/blackbaud/skyux/commit/6c3f370c989c9068fce0779d84c6f48f31b3c8f4)), closes [AB#3642976](https://github.com/blackbaud/AB/issues/3642976) [AB#3691545](https://github.com/blackbaud/AB/issues/3691545)


### Bug Fixes

* **components/filter-bar:** ensure order of selected filters remains constant ([#4158](https://github.com/blackbaud/skyux/issues/4158)) ([#4166](https://github.com/blackbaud/skyux/issues/4166)) ([833f7ce](https://github.com/blackbaud/skyux/commit/833f7ce813b7a6568a009ad4c514fea8432218b1))
* **components/indicators:** use correct info icon matte token ([#4161](https://github.com/blackbaud/skyux/issues/4161)) ([#4165](https://github.com/blackbaud/skyux/issues/4165)) ([f4bfe2b](https://github.com/blackbaud/skyux/commit/f4bfe2bdcc7f9d5acd067bfaa7e6cd68aa88d204))

## [14.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/13.12.0...14.0.0-alpha.0) (2026-01-16)


### ⚠ BREAKING CHANGES

* add support for Angular 21 (#4152)

### Features

* add support for Angular 21 ([#4152](https://github.com/blackbaud/skyux/issues/4152)) ([491bf64](https://github.com/blackbaud/skyux/commit/491bf6457b2e36a46abaecca68e0d40972d5eaf8))

# [13.12.0](https://github.com/blackbaud/skyux/compare/13.11.5...13.12.0) (2026-01-15)


### Features

* **components/ag-grid:** auto-populate column configuration for data manager ([#4153](https://github.com/blackbaud/skyux/issues/4153)) ([e0a82b1](https://github.com/blackbaud/skyux/commit/e0a82b1062a414d201493ca17869c61ba5ca424e)), closes [AB#3642107](https://github.com/AB/issues/3642107)
* **components/ag-grid:** provide test harness for AG Grid ([#4150](https://github.com/blackbaud/skyux/issues/4150)) ([2a119cb](https://github.com/blackbaud/skyux/commit/2a119cb3731f0c8e10e5931878465ac996e5a738)), closes [AB#3672986](https://github.com/AB/issues/3672986) [#4063](https://github.com/blackbaud/skyux/issues/4063)
* **components/filter-bar:** add generics for filter types ([#4144](https://github.com/blackbaud/skyux/issues/4144)) ([3108198](https://github.com/blackbaud/skyux/commit/3108198bdba301aaabe0fa059e14746242336880)), closes [AB#3605105](https://github.com/AB/issues/3605105)
* **components/lookup:** support searching when minimum characters is set to 0 ([#4133](https://github.com/blackbaud/skyux/issues/4133)) ([806e17e](https://github.com/blackbaud/skyux/commit/806e17edff24b2f8dadbc43b9e39ba001f51701c)), closes [AB#3605881](https://github.com/AB/issues/3605881)
* **components/theme:** visual test data viz colors and add to public API ([#4146](https://github.com/blackbaud/skyux/issues/4146)) ([112f2cd](https://github.com/blackbaud/skyux/commit/112f2cda9ab6620739613b1e366437bbb63fd875))



## [13.11.5](https://github.com/blackbaud/skyux/compare/13.11.4...13.11.5) (2026-01-08)


### Bug Fixes

* **sdk/skyux-eslint:** add clarification regarding input box to `no-unbound-id` docs ([#4142](https://github.com/blackbaud/skyux/issues/4142)) ([d01129a](https://github.com/blackbaud/skyux/commit/d01129a8bc71e51d87224c795bbd2e2eb0e90bef))
* **sdk/skyux-eslint:** fix lint rule help URLs ([#4141](https://github.com/blackbaud/skyux/issues/4141)) ([feef5f1](https://github.com/blackbaud/skyux/commit/feef5f1142fe427b707d4b6483e670a72dbdd40a))



## [13.11.4](https://github.com/blackbaud/skyux/compare/13.11.3...13.11.4) (2025-12-19)


### Bug Fixes

* **components/modals:** add font family override for modal header in default ([#4135](https://github.com/blackbaud/skyux/issues/4135)) ([60aaa32](https://github.com/blackbaud/skyux/commit/60aaa320728d2bb57e3e813ec0cd44cb85764544)), closes [AB#3648543](https://github.com/AB/issues/3648543)
* **components/select-field:** update menu icon ([#4132](https://github.com/blackbaud/skyux/issues/4132)) ([55f8ced](https://github.com/blackbaud/skyux/commit/55f8ced54859d5bb9b04112d6d238eca247e2d7f)), closes [AB#3653804](https://github.com/AB/issues/3653804)



## [13.11.3](https://github.com/blackbaud/skyux/compare/13.11.2...13.11.3) (2025-12-16)


### Bug Fixes

* **components/ag-grid:** wait for grid to be ready before api call ([#4129](https://github.com/blackbaud/skyux/issues/4129)) ([12e1f17](https://github.com/blackbaud/skyux/commit/12e1f17494a0654fc1ff6efc20dc377764fd4759)), closes [AB#3652352](https://github.com/AB/issues/3652352)



## [13.11.2](https://github.com/blackbaud/skyux/compare/13.11.1...13.11.2) (2025-12-16)


### Bug Fixes

* **components/ag-grid:** wait for grid to be ready before applying data manager column sizes ([#4128](https://github.com/blackbaud/skyux/issues/4128)) ([4e28b1a](https://github.com/blackbaud/skyux/commit/4e28b1ad66acbd6485c3326f7616e3b57f475425)), closes [AB#3652352](https://github.com/AB/issues/3652352)
* **components/data-manager:** cleanup observable subscription ([#4126](https://github.com/blackbaud/skyux/issues/4126)) ([b61a72b](https://github.com/blackbaud/skyux/commit/b61a72b2dbd54a373622c0d8635535ecca5f8227)), closes [AB#3597884](https://github.com/AB/issues/3597884)



## [13.11.1](https://github.com/blackbaud/skyux/compare/13.11.0...13.11.1) (2025-12-15)


### Bug Fixes

* **components/code-examples:** simplify data manager code examples ([#4122](https://github.com/blackbaud/skyux/issues/4122)) ([77198c8](https://github.com/blackbaud/skyux/commit/77198c8dd31e1033b3e852da13031c6e6b495bae))
* **components/docs-tools:** allow for code examples without specifying `componentType` ([#4124](https://github.com/blackbaud/skyux/issues/4124)) ([780643f](https://github.com/blackbaud/skyux/commit/780643fd837324c06753c72e2d898f3ef38ea776)), closes [AB#3583748](https://github.com/AB/issues/3583748)



# [13.11.0](https://github.com/blackbaud/skyux/compare/13.10.0...13.11.0) (2025-12-10)


### Bug Fixes

* **components/code-examples:** update record page with block layout to match demo ([#4116](https://github.com/blackbaud/skyux/issues/4116)) ([16c1e7f](https://github.com/blackbaud/skyux/commit/16c1e7f2a45f2c909594db14d2defc381d052216)), closes [AB#3642784](https://github.com/AB/issues/3642784)
* **components/ag-grid:** cell editors should stop editing on focusout event ([#4117](https://github.com/blackbaud/skyux/issues/4117)) ([#4119](https://github.com/blackbaud/skyux/issues/4119)) ([9770553](https://github.com/blackbaud/skyux/commit/977055311c21322812dba488a275c5b7a859f9a3)), closes [AB#3644316](https://github.com/AB/issues/3644316)


### Features

* update design tokens to 4.0.2 ([#4106](https://github.com/blackbaud/skyux/issues/4106)) ([bba8c12](https://github.com/blackbaud/skyux/commit/bba8c12840442b395770e7ab9e9f755bf6b4e630))



## [12.44.1](https://github.com/blackbaud/skyux/compare/12.44.0...12.44.1) (2025-12-09)


### Bug Fixes

* **components/ag-grid:** cell editors should stop editing on focusout event ([#4117](https://github.com/blackbaud/skyux/issues/4117)) ([9475058](https://github.com/blackbaud/skyux/commit/94750584cceef1ae49a6a47e66e5648f6c2f09dd)), closes [AB#3644316](https://github.com/AB/issues/3644316)

# [12.44.0](https://github.com/blackbaud/skyux/compare/12.43.0...12.44.0) (2025-12-08)


### Bug Fixes

* **components/autonumeric:** return correct value when typing on an Android device ([#4104](https://github.com/blackbaud/skyux/issues/4104)) ([a888fb8](https://github.com/blackbaud/skyux/commit/a888fb816a85bcdc751e16c5fee951b4c3bc9e69)), closes [AB#3617801](https://github.com/AB/issues/3617801)
* update dependencies to address vulnerabilities ([#4113](https://github.com/blackbaud/skyux/issues/4113)) ([2c4a81b](https://github.com/blackbaud/skyux/commit/2c4a81bf112c12c4b9d0bc66452db3e5043b457b))

# [12.43.0](https://github.com/blackbaud/skyux/compare/12.42.0...12.43.0) (2025-12-05)


### Bug Fixes

* **components/autonumeric:** return correct value when typing on an Android device ([#4104](https://github.com/blackbaud/skyux/issues/4104)) ([a888fb8](https://github.com/blackbaud/skyux/commit/a888fb816a85bcdc751e16c5fee951b4c3bc9e69)), closes [AB#3617801](https://github.com/AB/issues/3617801)

# [13.10.0](https://github.com/blackbaud/skyux/compare/13.9.1...13.10.0) (2025-12-02)


### Features

* update ag grid package versions ([#4095](https://github.com/blackbaud/skyux/issues/4095)) ([aa50bb4](https://github.com/blackbaud/skyux/commit/aa50bb451ddae6600f67b7add78dabd79998c287))
* update design tokens to 3.3.0 ([#4098](https://github.com/blackbaud/skyux/issues/4098)) ([5f5fc9c](https://github.com/blackbaud/skyux/commit/5f5fc9cb8913fe32ef18214ae3c0dd20afd51156))

## [13.9.1](https://github.com/blackbaud/skyux/compare/13.9.0...13.9.1) (2025-12-02)


### Bug Fixes

* restore module providers ([#4096](https://github.com/blackbaud/skyux/issues/4096)) ([ed5703d](https://github.com/blackbaud/skyux/commit/ed5703d72369897c29ce8016417939818d65f994)), closes [#4045](https://github.com/blackbaud/skyux/issues/4045) [AB#3637634](https://github.com/AB/issues/3637634)



# [13.9.0](https://github.com/blackbaud/skyux/compare/13.8.2...13.9.0) (2025-12-01)


### Bug Fixes

* **components/ag-grid:** lookup cell editor should not stop editing when adding a new record ([#4086](https://github.com/blackbaud/skyux/issues/4086)) ([cbd547b](https://github.com/blackbaud/skyux/commit/cbd547be48e28e257c8be69f1628174f9cd35d8b)), closes [AB#3619682](https://github.com/AB/issues/3619682)
* **components/filter-bar:** add top border styling for filter bar in data manager ([#4094](https://github.com/blackbaud/skyux/issues/4094)) ([7bdc781](https://github.com/blackbaud/skyux/commit/7bdc781b45523b4ce49cfaaa48c1c66230016595))
* **components/tabs:** tab dropdown close button is on the right in modern theme ([#4073](https://github.com/blackbaud/skyux/issues/4073)) ([d7deacb](https://github.com/blackbaud/skyux/commit/d7deacbbc06c15b7adac1fff9e1827b6a1d2afc3)), closes [AB#3614210](https://github.com/AB/issues/3614210)
* **components/theme:** fix default semantic header styling ([#4093](https://github.com/blackbaud/skyux/issues/4093)) ([8591069](https://github.com/blackbaud/skyux/commit/8591069d032b396cc470b0071036934e08a33b34)), closes [AB#3618574](https://github.com/AB/issues/3618574)


### Features

* **components/packages:** create schematic to convert SKY UX projects to use standalone components ([#4082](https://github.com/blackbaud/skyux/issues/4082)) ([9c1b329](https://github.com/blackbaud/skyux/commit/9c1b32960cb1a796505bef526c3d912d7f167611)), closes [AB#3603880](https://github.com/AB/issues/3603880)



## [13.8.2](https://github.com/blackbaud/skyux/compare/13.8.1...13.8.2) (2025-11-14)


### Bug Fixes

* **components/layout:** use correct background and border for toolbar view actions ([#4083](https://github.com/blackbaud/skyux/issues/4083)) ([ff42c35](https://github.com/blackbaud/skyux/commit/ff42c3565f55d34d5ddbdf532156f1e83654148b))
* **components/lookup:** use correct mobile search background color, collapse button size ([#4085](https://github.com/blackbaud/skyux/issues/4085)) ([2eae75c](https://github.com/blackbaud/skyux/commit/2eae75ce95e0f204cea0b5276da36e23eeb8c6cd))



## [13.8.1](https://github.com/blackbaud/skyux/compare/13.8.0...13.8.1) (2025-11-13)


### Bug Fixes

* **components/lookup:** clicking selection modal label area selects item ([#4074](https://github.com/blackbaud/skyux/issues/4074)) ([905c925](https://github.com/blackbaud/skyux/commit/905c92595509ba9d531fdfab1f9b44a156755525)), closes [AB#3615418](https://github.com/AB/issues/3615418)
* **components/tiles:** use same heading size for tile title and summary ([#4077](https://github.com/blackbaud/skyux/issues/4077)) ([9c1ee1f](https://github.com/blackbaud/skyux/commit/9c1ee1faee1876c3e0d11db50c1dfa22f6b446bd))
* remove redundant header classes  ([#4071](https://github.com/blackbaud/skyux/issues/4071)) ([c61f9dd](https://github.com/blackbaud/skyux/commit/c61f9dd6be122a51019f1626f52677988ced0224)), closes [AB#3613664](https://github.com/AB/issues/3613664)



# [13.8.0](https://github.com/blackbaud/skyux/compare/13.7.2...13.8.0) (2025-11-10)


### Bug Fixes

* add missed links to global help docs ([#4064](https://github.com/blackbaud/skyux/issues/4064)) ([2c45bce](https://github.com/blackbaud/skyux/commit/2c45bce4f389afebf218803a91bb963e233b03e7)), closes [AB#3612167](https://github.com/AB/issues/3612167)
* **components/ag-grid:** maintain column types when using service grid options ([#4078](https://github.com/blackbaud/skyux/issues/4078)) ([bcabffc](https://github.com/blackbaud/skyux/commit/bcabffc731160f08949fcdca0b9a9739b2db7051))


### Features

* add helper functions to get custom form errors and add SkyFormErrorHarness to docs ([#4070](https://github.com/blackbaud/skyux/issues/4070)) ([99d83b9](https://github.com/blackbaud/skyux/commit/99d83b908916b70ad10861aeaf74bf56b49720e2)), closes [AB#3609292](https://github.com/AB/issues/3609292)



## [13.7.2](https://github.com/blackbaud/skyux/compare/13.7.1...13.7.2) (2025-11-05)


### Bug Fixes

* remove incorrect form control class from input box examples ([#4066](https://github.com/blackbaud/skyux/issues/4066)) ([c558e00](https://github.com/blackbaud/skyux/commit/c558e00e169dcc2fe56ef223c9e408970d964b61))
* remove non-component cell renderer templates from page examples ([#4068](https://github.com/blackbaud/skyux/issues/4068)) ([c0f30ce](https://github.com/blackbaud/skyux/commit/c0f30cee8518d97461ebfffa918fc0a5aec92cce)), closes [AB#3613689](https://github.com/AB/issues/3613689)
* update code examples data manager summary count ([#4065](https://github.com/blackbaud/skyux/issues/4065)) ([8f2f113](https://github.com/blackbaud/skyux/commit/8f2f113881682dc996e6afa8b03ab91ab617a1be))
* update data entry grid example toolbar ([#4072](https://github.com/blackbaud/skyux/issues/4072)) ([c2e7a7a](https://github.com/blackbaud/skyux/commit/c2e7a7a69f855b5406b200735873b46b1e5c54ca))
* update filter bar code examples to use writeable signals ([#4076](https://github.com/blackbaud/skyux/issues/4076)) ([f73799b](https://github.com/blackbaud/skyux/commit/f73799bca6526aaf461c4031e220ea476f808830))



## [13.7.1](https://github.com/blackbaud/skyux/compare/13.7.0...13.7.1) (2025-10-31)


### Bug Fixes

* **components/lists:** add background color styles to list summary when scrolled ([#4062](https://github.com/blackbaud/skyux/issues/4062)) ([1cd5912](https://github.com/blackbaud/skyux/commit/1cd5912f3956ef47f4026997c93a91f9a1a615b4))
* **components/lists:** remove non-selectable repeater item from tab order and update role of repeater item with only context-menu to `grid` ([#4057](https://github.com/blackbaud/skyux/issues/4057)) ([b426ba3](https://github.com/blackbaud/skyux/commit/b426ba351b71c73d5b825b859d961d51a022b720)), closes [AB#3430131](https://github.com/AB/issues/3430131)



# [13.7.0](https://github.com/blackbaud/skyux/compare/13.6.2...13.7.0) (2025-10-24)


### Bug Fixes

* **components/indicators:** align key info value line-height with font class ([#4046](https://github.com/blackbaud/skyux/issues/4046)) ([a25b524](https://github.com/blackbaud/skyux/commit/a25b524e3abc8067dfb1d3710b9043a45ecc81b3)), closes [AB#3591446](https://github.com/AB/issues/3591446)


### Features

* update design tokens to 3.2.0 ([#4059](https://github.com/blackbaud/skyux/issues/4059)) ([852b7a0](https://github.com/blackbaud/skyux/commit/852b7a09c4d25c7d7c83156d76949042d115b972))



## [13.6.2](https://github.com/blackbaud/skyux/compare/13.6.1...13.6.2) (2025-10-22)


### Bug Fixes

* **components/ag-grid:** data manager should unsubscribe when the grid shuts down ([#4055](https://github.com/blackbaud/skyux/issues/4055)) ([854eb0c](https://github.com/blackbaud/skyux/commit/854eb0c0332b96ea08fe603344e54c362089aaa6)), closes [AB#3601959](https://github.com/AB/issues/3601959)
* **components/lookup:** single select wrapper set display to `flex` ([#4033](https://github.com/blackbaud/skyux/issues/4033)) ([8b7cd1a](https://github.com/blackbaud/skyux/commit/8b7cd1aebb062c7fae47f71bf6ae68d60f6529d9)), closes [AB#3430131](https://github.com/AB/issues/3430131)
* **sdk/eslint-config-skyux:** allow style bindings for `@angular-eslint/template/no-inline-styles` ESLint rule ([#4053](https://github.com/blackbaud/skyux/issues/4053)) ([0774682](https://github.com/blackbaud/skyux/commit/07746820246b90d53f9711b5c86dd293e7761000))



## [13.6.1](https://github.com/blackbaud/skyux/compare/13.6.0...13.6.1) (2025-10-20)


### Bug Fixes

* **components/lists:** add appropriate spacing around list summary items ([#4049](https://github.com/blackbaud/skyux/issues/4049)) ([2d1ee9c](https://github.com/blackbaud/skyux/commit/2d1ee9cd7c02f87cb58265ee380017a5a4d74251))



# [13.6.0](https://github.com/blackbaud/skyux/compare/13.5.2...13.6.0) (2025-10-16)


### Bug Fixes

* add list summary to code examples ([#4043](https://github.com/blackbaud/skyux/issues/4043)) ([92b929a](https://github.com/blackbaud/skyux/commit/92b929ad7907c3138b8ca185d248eae85f4580a1))


### Features

* integrate filter bar with data manager ([#4029](https://github.com/blackbaud/skyux/issues/4029)) ([91ba220](https://github.com/blackbaud/skyux/commit/91ba220a803478c860dbc1fb118cbd1fbb292f52))



## [13.5.2](https://github.com/blackbaud/skyux/compare/13.5.1...13.5.2) (2025-10-16)


### Bug Fixes

* **components/lists:** sort items use pointer cursor ([#4037](https://github.com/blackbaud/skyux/issues/4037)) ([5c5f617](https://github.com/blackbaud/skyux/commit/5c5f61710f0def590c9334417c281417d087cd9a)), closes [AB#3592292](https://github.com/AB/issues/3592292)
* update design tokens to version `3.1.1` ([#4042](https://github.com/blackbaud/skyux/issues/4042)) ([be25ea9](https://github.com/blackbaud/skyux/commit/be25ea9ad4df7857d54eac4e043e3d1dcb701c2b))



## [13.5.1](https://github.com/blackbaud/skyux/compare/13.5.0...13.5.1) (2025-10-15)


### Bug Fixes

* **components/theme:** properly default brand when setting theme to modern ([#4038](https://github.com/blackbaud/skyux/issues/4038)) ([730e54f](https://github.com/blackbaud/skyux/commit/730e54f167da7aab9d22a53fdb82e29fe133ef31))



# [13.5.0](https://github.com/blackbaud/skyux/compare/13.4.1...13.5.0) (2025-10-14)


### Features

* update design tokens to version `3.1.0` ([#4034](https://github.com/blackbaud/skyux/issues/4034)) ([a667d8e](https://github.com/blackbaud/skyux/commit/a667d8eb41a2479df5c5123a67c98e0f360f7263))



## [13.4.1](https://github.com/blackbaud/skyux/compare/13.4.0...13.4.1) (2025-10-13)


### Bug Fixes

* **components/forms:** errored file attachment styling ([#4024](https://github.com/blackbaud/skyux/issues/4024)) ([2494b0a](https://github.com/blackbaud/skyux/commit/2494b0acacfc9a4f2befe6a616363696e24d632a)), closes [AB#3581749](https://dev.azure.com/blackbaud/Products/_workitems/edit/3581749)
* **components/lookup:** clicking selection modal label text selects item ([#4027](https://github.com/blackbaud/skyux/issues/4027)) ([50e6590](https://github.com/blackbaud/skyux/commit/50e6590662cacfd428bbe327d0ffd2721102c7d2)), closes [AB#3299119](https://dev.azure.com/blackbaud/Products/_workitems/edit/3299119)



# [13.4.0](https://github.com/blackbaud/skyux/compare/13.3.1...13.4.0) (2025-10-13)


### Features

* **components/lists:** add list summary component ([#4016](https://github.com/blackbaud/skyux/issues/4016)) ([d923800](https://github.com/blackbaud/skyux/commit/d9238002cb202bff6e2e89a35bc0245c04db74b7))



## [13.3.1](https://github.com/blackbaud/skyux/compare/13.3.0...13.3.1) (2025-10-07)


### Bug Fixes

* **components/flyout:** account for header height in flyout content height ([#4019](https://github.com/blackbaud/skyux/issues/4019)) ([76e3986](https://github.com/blackbaud/skyux/commit/76e398670ba2a2b1f260f8d743f41c55928695ab))
* **components/theme:** properly default brand to blackbaud for modern theme ([#4018](https://github.com/blackbaud/skyux/issues/4018)) ([1fe8a8f](https://github.com/blackbaud/skyux/commit/1fe8a8f344cce1aa94ca16b44fd41b36993ba720))



# [13.3.0](https://github.com/blackbaud/skyux/compare/13.2.0...13.3.0) (2025-10-03)


### Bug Fixes

* **components/filter-bar:** filter bar respects empty appliedFilters array ([#4014](https://github.com/blackbaud/skyux/issues/4014)) ([3688d5a](https://github.com/blackbaud/skyux/commit/3688d5a41ebe622aa2a5144b9214e0bcd5cb85fa))


### Features

* add support for split view in a data manager docked in a page ([#3991](https://github.com/blackbaud/skyux/issues/3991)) ([eab5b50](https://github.com/blackbaud/skyux/commit/eab5b5089f4a609085c7dc1a59701de24fea3d40)), closes [AB#3418840](https://dev.azure.com/blackbaud/Products/_workitems/edit/3418840)
* **components/indicators:** add help popover methods to key info harness ([#4017](https://github.com/blackbaud/skyux/issues/4017)) ([66337b4](https://github.com/blackbaud/skyux/commit/66337b4c8f87cb1cd48908d45b4e50c15ae4167b))
* **components/lists:** add updated testing support for repeater ([#3978](https://github.com/blackbaud/skyux/issues/3978)) ([#4010](https://github.com/blackbaud/skyux/issues/4010)) ([75805bc](https://github.com/blackbaud/skyux/commit/75805bca4f5f455d4acb269f338cad101ef24e62)), closes [AB#3554647](https://dev.azure.com/blackbaud/Products/_workitems/edit/3554647)

# [12.42.0](https://github.com/blackbaud/skyux/compare/12.41.1...12.42.0) (2025-09-30)


### Features

* **components/lists:** add updated testing support for repeater ([#3978](https://github.com/blackbaud/skyux/issues/3978)) ([d668143](https://github.com/blackbaud/skyux/commit/d6681432b5415c566ad3dd1fb2ffb39efe117c2a)), closes [AB#3554647](https://dev.azure.com/blackbaud/Products/_workitems/edit/3554647)



# [13.2.0](https://github.com/blackbaud/skyux/compare/13.1.0...13.2.0) (2025-10-01)


### Bug Fixes

* **components/filter-bar:** update filter bar code example null filter value to empty select option ([#3951](https://github.com/blackbaud/skyux/issues/3951)) ([#3965](https://github.com/blackbaud/skyux/issues/3965)) ([46bbb0f](https://github.com/blackbaud/skyux/commit/46bbb0f27af1bf322feac5d6104493daf30106be))
* **components/forms:** file attachment file names are styled with `sky-btn-inline-link` ([#4008](https://github.com/blackbaud/skyux/issues/4008)) ([cfa431b](https://github.com/blackbaud/skyux/commit/cfa431b93dd24843bd01b4d3b9bf1a8aa7d9e438)), closes [AB#3579522](https://dev.azure.com/blackbaud/Products/_workitems/edit/3579522)
* **components/forms:** validate file attachment on cancel and on blur when not opening file dialog ([#4004](https://github.com/blackbaud/skyux/issues/4004)) ([d6ccbd1](https://github.com/blackbaud/skyux/commit/d6ccbd16980c3d438a0eff238508e481bae606da))
* selected switch background should go to border edge ([#4006](https://github.com/blackbaud/skyux/issues/4006)) ([43fa205](https://github.com/blackbaud/skyux/commit/43fa205a154af59e8e242e7f0236edcebf48b676))


### Features

* **components/filter-bar:** add filter item lookup component ([#4007](https://github.com/blackbaud/skyux/issues/4007)) ([b6715e6](https://github.com/blackbaud/skyux/commit/b6715e62559a6b84dd3b73fbef2599c3b7afa43d))



# [13.1.0](https://github.com/blackbaud/skyux/compare/13.0.1...13.1.0) (2025-09-29)


### Bug Fixes

* downgrade required version of ag-grid ([#3997](https://github.com/blackbaud/skyux/issues/3997)) ([90d436f](https://github.com/blackbaud/skyux/commit/90d436f2ab69faa212876c416571dc87ef37fae4))


### Features

* **components/icon:** use v10 of icons ([#3994](https://github.com/blackbaud/skyux/issues/3994)) ([87a862a](https://github.com/blackbaud/skyux/commit/87a862a7ff05929c13dbc7b164a2a3061ecf737b))



# [13.1.0](https://github.com/blackbaud/skyux/compare/13.0.1...13.1.0) (2025-09-26)


### Bug Fixes

* downgrade required version of ag-grid ([#3997](https://github.com/blackbaud/skyux/issues/3997)) ([90d436f](https://github.com/blackbaud/skyux/commit/90d436f2ab69faa212876c416571dc87ef37fae4))


### Features

* **components/icon:** use v10 of icons ([#3994](https://github.com/blackbaud/skyux/issues/3994)) ([87a862a](https://github.com/blackbaud/skyux/commit/87a862a7ff05929c13dbc7b164a2a3061ecf737b))



## [13.0.1](https://github.com/blackbaud/skyux/compare/13.0.0...13.0.1) (2025-09-24)


### Bug Fixes

* **components/ag-grid:** add JSDocs for cell editor params interfaces ([#3939](https://github.com/blackbaud/skyux/issues/3939)) ([#3980](https://github.com/blackbaud/skyux/issues/3980)) ([060fba7](https://github.com/blackbaud/skyux/commit/060fba79d0efd681aa9c04dce14bca81d0696973))
* **components/core:** update trim directive to only trim first and last text nodes ([#3988](https://github.com/blackbaud/skyux/issues/3988)) ([303c39d](https://github.com/blackbaud/skyux/commit/303c39da0aaef32c1ac17a05c8bfe7e891eacf98))
* **components/packages:** pin version for v13 migrations ([#3987](https://github.com/blackbaud/skyux/issues/3987)) ([eb81596](https://github.com/blackbaud/skyux/commit/eb81596716381967a71fa2773cf39b0b572891e6))
* **components/theme:** update missing custom properties for modern theme ([#3984](https://github.com/blackbaud/skyux/issues/3984)) ([ad006ec](https://github.com/blackbaud/skyux/commit/ad006ecd5e33fc4d5a9fa9a3c21e1d5ee8e0ca75))

## [12.41.1](https://github.com/blackbaud/skyux/compare/12.41.0...12.41.1) (2025-09-22)


### Bug Fixes

* **components/ag-grid:** add JSDocs for cell editor params interfaces ([#3939](https://github.com/blackbaud/skyux/issues/3939)) ([8699ede](https://github.com/blackbaud/skyux/commit/8699ede919d6ba9f06df4a601e75bb6055914532))
* **components/filter-bar:** update filter bar code example null filter value to empty select option ([#3951](https://github.com/blackbaud/skyux/issues/3951)) ([229f19e](https://github.com/blackbaud/skyux/commit/229f19e831e294be2ebbb3d78f2e6f0496211d8e))

## [13.0.0](https://github.com/blackbaud/skyux/compare/13.0.0-beta.1...13.0.0) (2025-09-18)


### ⚠ BREAKING CHANGES

* **sdk/stylelint-config-skyux:** add support for `stylelint-config-recommended-scss@16.0.1` ([#3930](https://github.com/blackbaud/skyux/issues/3930)) ([a6225cd](https://github.com/blackbaud/skyux/commit/a6225cd5c12de844a6ce6ec05c111ea3b51b8fff))
* child harness methods standardization ([#3854](https://github.com/blackbaud/skyux/issues/3854)) ([38806f3](https://github.com/blackbaud/skyux/commit/38806f3a865c1e33d4832d84fe5eba8eb42b1b8b))
* make `@skyux-sdk/testing` an optional peer dependency; deprecate legacy testing fixtures ([#3840](https://github.com/blackbaud/skyux/issues/3840)) ([65f8d6e](https://github.com/blackbaud/skyux/commit/65f8d6ef727a5d1700be58f59c213e78a3be2fa5))
* **sdk/eslint-config:** add prompt to `ng add` schematic to install `eslint-config-skyux` instead ([#3845](https://github.com/blackbaud/skyux/issues/3845)) ([915cb93](https://github.com/blackbaud/skyux/commit/915cb93f9541f86ef0391e9efa2bdb86b7034729))
* **sdk/eslint-config-skyux:** re-enable `@angular-eslint/prefer-standalone` ESLint rule ([#3837](https://github.com/blackbaud/skyux/issues/3837)) ([d8987ad](https://github.com/blackbaud/skyux/commit/d8987adc099fc280ec83fe793220860faf79d88c))
* **components/layout:** deprecated page component has been removed and consumers should use the page component in the pages library ([#3824](https://github.com/blackbaud/skyux/issues/3824)) ([e1b780c](https://github.com/blackbaud/skyux/commit/e1b780cbbe1c8f28d469bfeb58402137399b1816))
* **components/icon:** remove deprecated `icon`, `iconType`, `size`, and `fixedWidth` inputs from icons in favor of `iconName` and `iconSize` ([#3804](https://github.com/blackbaud/skyux/issues/3804)) ([d4938a0](https://github.com/blackbaud/skyux/commit/d4938a01c9213cb832d2027965255bb38ee95f27))
* **components/theme:** remove the `--sky-category-color-light-blue` custom property in favor of `--sky-category-color-green` and add a schematic to convert existing usages ([#3805](https://github.com/blackbaud/skyux/issues/3805)) ([f3ec92d](https://github.com/blackbaud/skyux/commit/f3ec92d27f675fda52dd34d2520ab95034bd5eb3))
* **components/forms:** remove deprecated `icon` input from checkboxes in favor of `iconName` ([#3802](https://github.com/blackbaud/skyux/issues/3802)) ([73e55d7](https://github.com/blackbaud/skyux/commit/73e55d769bdc46071fc4f474462e19153ffa7146))
* **components/forms:** remove deprecated `icon` input from radios in favor of `iconName` ([#3796](https://github.com/blackbaud/skyux/issues/3796)) ([a7d24ae](https://github.com/blackbaud/skyux/commit/a7d24aefd80894d0ee74eb3e41610bb230e2ddaa))
* remove modern v1 support from sectioned form, split view, tabs, text editor, theme, tile, toast, and vertical tabs ([#3787](https://github.com/blackbaud/skyux/issues/3787)) ([8441a4c](https://github.com/blackbaud/skyux/commit/8441a4ccae9ec56516f8615b553fa21a21a46bc6))
* remove modern v1 support from alert, box, card, chevron, description list, expansion indicator, filter, infinite scroll, inline form, label, paging, repeater, status indicator, sort, toolbar, and wait ([#3785](https://github.com/blackbaud/skyux/issues/3785)) ([9f2d48e](https://github.com/blackbaud/skyux/commit/9f2d48e071d6fd689ea65cfe38275765eb73cfc9))
* **components/layout:** remove deprecated `iconType` input from the action button icon in favor of `iconName` ([#3793](https://github.com/blackbaud/skyux/issues/3793)) ([742fcfb](https://github.com/blackbaud/skyux/commit/742fcfb021f4ec6668bc22b54b1801571be2b8e1))
* remove modern v1 support from autocomplete, confirm, country field, dropdown, lookup, modal, navbar, phone field, popover, progress indicator, and search ([#3786](https://github.com/blackbaud/skyux/issues/3786)) ([9679202](https://github.com/blackbaud/skyux/commit/9679202529b1285e7fa8ee0039b54fa6d78998a8))
* **components/data-manager:** remove deprecated `icon` input from the data view config in favor of `iconName` ([#3792](https://github.com/blackbaud/skyux/issues/3792)) ([bb84f57](https://github.com/blackbaud/skyux/commit/bb84f57508250da387f00cc7dde797d3b5cd4da7))
* remove modern v1 support from character count, checkbox, data manager, datepicker, field group, file attachment, file drop, flyout, input box, radio, selection box, timepicker, and toggle switch ([#3783](https://github.com/blackbaud/skyux/issues/3783)) ([5d61e7f](https://github.com/blackbaud/skyux/commit/5d61e7f227c2967d7a91b04526494767ffb81406))
* remove modern v1 support from ag-grid, avatar, colorpicker, summary action bar, and tree view ([#3780](https://github.com/blackbaud/skyux/issues/3780)) ([8b1996e](https://github.com/blackbaud/skyux/commit/8b1996e2aeaaa8331a58717051f5c2a37545e0ef))
* add support for Angular 20 ([#3556](https://github.com/blackbaud/skyux/issues/3556)) ([a368f3c](https://github.com/blackbaud/skyux/commit/a368f3c6da0f05452f0895263f9175c626b04e22))

### Features

* add support for Angular 20.3.x ([#3971](https://github.com/blackbaud/skyux/issues/3971)) ([67b45b1](https://github.com/blackbaud/skyux/commit/67b45b17be4edb3494cd4efd267bd11cc7aa5297))
* initial beta release ([#3956](https://github.com/blackbaud/skyux/issues/3956)) ([5daa80b](https://github.com/blackbaud/skyux/commit/5daa80bcf21d3f0133bbaad9853aab95d784aaf8))
* add child harness method standardization prompt ([#3919](https://github.com/blackbaud/skyux/issues/3919)) ([3f3c83d](https://github.com/blackbaud/skyux/commit/3f3c83d930d889eb9d3640b73fa293ecf97c5b5d))
* **components/ag-grid:** support AG Grid 34.2 ([#3931](https://github.com/blackbaud/skyux/issues/3931)) ([45dbc45](https://github.com/blackbaud/skyux/commit/45dbc4563634c14ae116be30495c549191b758a7))
* **components/errors:** update error images to match v2 modern visual styles ([#3927](https://github.com/blackbaud/skyux/issues/3927)) ([61d67f3](https://github.com/blackbaud/skyux/commit/61d67f3d278ee75c0f864b265a75ba6429fecf32))
* **components/layout:** add Copilot instruction file for Stache action button migration ([#3932](https://github.com/blackbaud/skyux/issues/3932)) ([ce6f347](https://github.com/blackbaud/skyux/commit/ce6f3477008f3e5062c5106a385b712aa309dc59))
* **sdk/stylelint-config-skyux:** add support for `stylelint-config-recommended-scss@16.0.1` ([#3930](https://github.com/blackbaud/skyux/issues/3930)) ([a6225cd](https://github.com/blackbaud/skyux/commit/a6225cd5c12de844a6ce6ec05c111ea3b51b8fff))
* **components/packages:** create schematic to remove fixedWidth input on sky-icon ([#3895](https://github.com/blackbaud/skyux/issues/3895)) ([1d6850d](https://github.com/blackbaud/skyux/commit/1d6850db02924449f2bb3c655b02e9fdb753dcaf))
* **components/packages:** create schematic to update data view config icon ([#3902](https://github.com/blackbaud/skyux/issues/3902)) ([675c81f](https://github.com/blackbaud/skyux/commit/675c81f0d1fe4e00a36fb416cdcb5a6270532a26))
* child harness methods standardization ([#3854](https://github.com/blackbaud/skyux/issues/3854)) ([38806f3](https://github.com/blackbaud/skyux/commit/38806f3a865c1e33d4832d84fe5eba8eb42b1b8b))
* **components/packages:** create schematic to fix deep imports ([#3872](https://github.com/blackbaud/skyux/issues/3872)) ([914b1a9](https://github.com/blackbaud/skyux/commit/914b1a9f1a22919fabddc1707ad033cb23e407ed))
* **components/tabs:** add code example for vertical tabs with both grouped and ungrouped tabs ([#3868](https://github.com/blackbaud/skyux/issues/3868)) ([73d0c62](https://github.com/blackbaud/skyux/commit/73d0c62d846c683c7196ea17062412111a5e8d66))
* **components/tabs:** vertical tab groups and top level tabs are aligned and use new interactive states ([#3864](https://github.com/blackbaud/skyux/issues/3864)) ([5d7c9e5](https://github.com/blackbaud/skyux/commit/5d7c9e5056336c08327e4347fbd5a48e755b43a1))
* **components/ag-grid:** support AG Grid 34 ([#3834](https://github.com/blackbaud/skyux/issues/3834)) ([22a65e7](https://github.com/blackbaud/skyux/commit/22a65e7fe84331dd91546894abca0dee36d8b0f3))
* **sdk/eslint-config:** add prompt to `ng add` schematic to install `eslint-config-skyux` instead ([#3845](https://github.com/blackbaud/skyux/issues/3845)) ([915cb93](https://github.com/blackbaud/skyux/commit/915cb93f9541f86ef0391e9efa2bdb86b7034729))
* **components/icon:** remove deprecated `icon`, `iconType`, `size`, and `fixedWidth` inputs from icons in favor of `iconName` and `iconSize` ([#3804](https://github.com/blackbaud/skyux/issues/3804)) ([d4938a0](https://github.com/blackbaud/skyux/commit/d4938a01c9213cb832d2027965255bb38ee95f27))
* **components/layout:** deprecated page component has been removed and consumers should use the page component in the pages library ([#3824](https://github.com/blackbaud/skyux/issues/3824)) ([e1b780c](https://github.com/blackbaud/skyux/commit/e1b780cbbe1c8f28d469bfeb58402137399b1816))
* **components/theme:** modern v2 styles are now the styles rendered for modern theme when no brand is applied ([#3829](https://github.com/blackbaud/skyux/issues/3829)) ([a323b13](https://github.com/blackbaud/skyux/commit/a323b13c0daf94f31a56bbef74409fb3304c6c31))
* **components/theme:** remove the `--sky-category-color-light-blue` custom property in favor of `--sky-category-color-green` and add a schematic to convert existing usages ([#3805](https://github.com/blackbaud/skyux/issues/3805)) ([f3ec92d](https://github.com/blackbaud/skyux/commit/f3ec92d27f675fda52dd34d2520ab95034bd5eb3))
* **components/data-manager:** remove deprecated `icon` input from the data view config in favor of `iconName` ([#3792](https://github.com/blackbaud/skyux/issues/3792)) ([bb84f57](https://github.com/blackbaud/skyux/commit/bb84f57508250da387f00cc7dde797d3b5cd4da7))
* **components/forms:** remove deprecated `icon` input from checkboxes in favor of `iconName` ([#3802](https://github.com/blackbaud/skyux/issues/3802)) ([73e55d7](https://github.com/blackbaud/skyux/commit/73e55d769bdc46071fc4f474462e19153ffa7146))
* **components/forms:** remove deprecated `icon` input from radios in favor of `iconName` ([#3796](https://github.com/blackbaud/skyux/issues/3796)) ([a7d24ae](https://github.com/blackbaud/skyux/commit/a7d24aefd80894d0ee74eb3e41610bb230e2ddaa))
* **components/layout:** remove deprecated `iconType` input from the action button icon in favor of `iconName` ([#3793](https://github.com/blackbaud/skyux/issues/3793)) ([742fcfb](https://github.com/blackbaud/skyux/commit/742fcfb021f4ec6668bc22b54b1801571be2b8e1))
* **components/lists:** tokenize list view grid styles ([#3751](https://github.com/blackbaud/skyux/issues/3751)) ([472ba60](https://github.com/blackbaud/skyux/commit/472ba60af2d407fdb6355eb4182fd498b3f05bc9))
* **components/lookup:** lookup no longer displays a search icon when `showMore` is not enabled ([#3714](https://github.com/blackbaud/skyux/issues/3714)) ([20ea8df](https://github.com/blackbaud/skyux/commit/20ea8df174a05c091957522989a2787ed8beb999))
* remove modern v1 support from ag-grid, avatar, colorpicker, summary action bar, and tree view ([#3780](https://github.com/blackbaud/skyux/issues/3780)) ([8b1996e](https://github.com/blackbaud/skyux/commit/8b1996e2aeaaa8331a58717051f5c2a37545e0ef))
* remove modern v1 support from alert, box, card, chevron, description list, expansion indicator, filter, infinite scroll, inline form, label, paging, repeater, status indicator, sort, toolbar, and wait ([#3785](https://github.com/blackbaud/skyux/issues/3785)) ([9f2d48e](https://github.com/blackbaud/skyux/commit/9f2d48e071d6fd689ea65cfe38275765eb73cfc9))
* remove modern v1 support from autocomplete, confirm, country field, dropdown, lookup, modal, navbar, phone field, popover, progress indicator, and search ([#3786](https://github.com/blackbaud/skyux/issues/3786)) ([9679202](https://github.com/blackbaud/skyux/commit/9679202529b1285e7fa8ee0039b54fa6d78998a8))
* remove modern v1 support from character count, checkbox, data manager, datepicker, field group, file attachment, file drop, flyout, input box, radio, selection box, timepicker, and toggle switch ([#3783](https://github.com/blackbaud/skyux/issues/3783)) ([5d61e7f](https://github.com/blackbaud/skyux/commit/5d61e7f227c2967d7a91b04526494767ffb81406))
* remove modern v1 support from sectioned form, split view, tabs, text editor, theme, tile, toast, and vertical tabs ([#3787](https://github.com/blackbaud/skyux/issues/3787)) ([8441a4c](https://github.com/blackbaud/skyux/commit/8441a4ccae9ec56516f8615b553fa21a21a46bc6))
* add support for Angular 20 ([#3556](https://github.com/blackbaud/skyux/issues/3556)) ([a368f3c](https://github.com/blackbaud/skyux/commit/a368f3c6da0f05452f0895263f9175c626b04e22))

### Bug Fixes

* **components/packages:** icon name schematic should handle exceptions ([#3936](https://github.com/blackbaud/skyux/issues/3936)) ([fd4dc77](https://github.com/blackbaud/skyux/commit/fd4dc776be30b2bdc21455d53534c07651fb50ef))
* **components/packages:** update data view config icon when property is initialized later ([#3915](https://github.com/blackbaud/skyux/issues/3915)) ([67dbca9](https://github.com/blackbaud/skyux/commit/67dbca99b13cada000219e6b147cdf446c1d65e7))
* **components/tabs:** vertical tab group padding does not jump during open and close animations ([#3884](https://github.com/blackbaud/skyux/issues/3884)) ([88ea5ce](https://github.com/blackbaud/skyux/commit/88ea5ceea1f1650d96b919e728e28405fab88f98))
* deprecate `@skyux-sdk/prettier-schematics` and `@skyux-sdk/eslint-config` ([#3859](https://github.com/blackbaud/skyux/issues/3859)) ([396f7dd](https://github.com/blackbaud/skyux/commit/396f7dd4d558453f23aad76d31f416c2ad7af0b4))
* make `@skyux-sdk/testing` an optional peer dependency; deprecate legacy testing fixtures ([#3840](https://github.com/blackbaud/skyux/issues/3840)) ([65f8d6e](https://github.com/blackbaud/skyux/commit/65f8d6ef727a5d1700be58f59c213e78a3be2fa5))
* **sdk/eslint-config-skyux:** re-enable `@angular-eslint/prefer-standalone` ESLint rule ([#3837](https://github.com/blackbaud/skyux/issues/3837)) ([d8987ad](https://github.com/blackbaud/skyux/commit/d8987adc099fc280ec83fe793220860faf79d88c))
* **components/packages:** fix "noop" migration path ([#3691](https://github.com/blackbaud/skyux/issues/3691)) ([3b0ae2a](https://github.com/blackbaud/skyux/commit/3b0ae2a898ca9ab9a15740d0cbf0c05acf76753c))
* selected tabs use new text and background color tokens, disabled toggle switches use updated tokens, and typography tokens are updated in v2 modern ([#3688](https://github.com/blackbaud/skyux/issues/3688)) ([#3690](https://github.com/blackbaud/skyux/issues/3690)) ([bf04262](https://github.com/blackbaud/skyux/commit/bf042629cdcbd0617c60e7a168cc44d797fd3f82))
* **components/packages:** update migrations path in package.json ([#3689](https://github.com/blackbaud/skyux/issues/3689)) ([f4bd962](https://github.com/blackbaud/skyux/commit/f4bd96271d66ba904e6aa6b39a351d32b3879747))
* **components/ag-grid:** sort icons use the small icon size ([#3597](https://github.com/blackbaud/skyux/issues/3597)) ([7750906](https://github.com/blackbaud/skyux/commit/7750906147f3f4b4b21f6f2f7abbabe58f49ad1e))
* **components/forms:** indeterminate checkboxes use small icons in v2 modern ([#3624](https://github.com/blackbaud/skyux/issues/3624)) ([e073cc6](https://github.com/blackbaud/skyux/commit/e073cc68752fa1e1cd03655b79f5aef723afdf2c))
* **components/help-inline:** help inline uses line icon for modern v2 ([#3596](https://github.com/blackbaud/skyux/issues/3596)) ([45c2918](https://github.com/blackbaud/skyux/commit/45c2918e662c68a55a9f7009b32b9fcd9633fb40))
* **components/packages:** remove unused schematics and rules ([#3642](https://github.com/blackbaud/skyux/issues/3642)) ([a1341a1](https://github.com/blackbaud/skyux/commit/a1341a14b28e9817cbff43238ae57fb76630fc18))
* **components/packages:** updated the `ng add` schematic to configure a workspace with a single project; workspaces with multiple projects should use the `add-skyux-to-project` schematic ([#3659](https://github.com/blackbaud/skyux/issues/3659)) ([233ded4](https://github.com/blackbaud/skyux/commit/233ded428fca3c1948896b8e97c3a7e1cdad349e))
* update `google-libphonenumber` and `intl-tel-input` and fix Syrian and Kyrgyzstan flags for country and phone field components ([#3581](https://github.com/blackbaud/skyux/issues/3581)) ([6b6eb45](https://github.com/blackbaud/skyux/commit/6b6eb45c0f9ccb3aec60917b9460dd1a0f1a407e))
* update all linting dependencies ([#3585](https://github.com/blackbaud/skyux/issues/3585)) ([d7e4963](https://github.com/blackbaud/skyux/commit/d7e4963f4bc961731f8ba7a538bbb1bcf3577f1b))
* update various dependencies ([#3590](https://github.com/blackbaud/skyux/issues/3590)) ([2cda2b2](https://github.com/blackbaud/skyux/commit/2cda2b25209fb70254e4cdfbccef259b04fa9fbd))

## [13.0.0-beta.1](https://github.com/blackbaud/skyux/compare/v13.0.0-beta.0...13.0.0-beta.1) (2025-09-18)


### Features

* add support for Angular 20.3.x ([#3971](https://github.com/blackbaud/skyux/issues/3971)) ([67b45b1](https://github.com/blackbaud/skyux/commit/67b45b17be4edb3494cd4efd267bd11cc7aa5297))

## [13.0.0-beta.0](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.14...v13.0.0-beta.0) (2025-09-17)


### Features

* initial beta release ([#3956](https://github.com/blackbaud/skyux/issues/3956)) ([5daa80b](https://github.com/blackbaud/skyux/commit/5daa80bcf21d3f0133bbaad9853aab95d784aaf8))


### Continuous Integration

* fix release as version ([#3963](https://github.com/blackbaud/skyux/issues/3963)) ([90d54bb](https://github.com/blackbaud/skyux/commit/90d54bbb20b8a18d51c83d5d8bb722a5b8b498e5))

## [13.0.0-alpha.14](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.13...13.0.0-alpha.14) (2025-09-16)


### Features

* use 3.0.0 of design tokens ([#3944](https://github.com/blackbaud/skyux/issues/3944)) ([3f9942e](https://github.com/blackbaud/skyux/commit/3f9942e28284ca2570f075145c6379bdb4ed36b5))
* use latest version of design tokens ([#3941](https://github.com/blackbaud/skyux/issues/3941)) ([7a97700](https://github.com/blackbaud/skyux/commit/7a97700abed6ac51991de0142ae5abe3cff29f24))

## [12.41.0](https://github.com/blackbaud/skyux/compare/12.40.0...12.41.0) (2025-09-15)


### Features

* use 3.0.0 of design tokens ([#3945](https://github.com/blackbaud/skyux/issues/3945)) ([cbdd7e0](https://github.com/blackbaud/skyux/commit/cbdd7e09ad838a9dbeeb54d6ed9f1dc483c7bdd8))
* use latest version of design tokens ([#3940](https://github.com/blackbaud/skyux/issues/3940)) ([30217f2](https://github.com/blackbaud/skyux/commit/30217f2d33e2743062b4792892ea3f6f024ec2d8))

## [13.0.0-alpha.13](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.12...13.0.0-alpha.13) (2025-09-13)


### Bug Fixes

* **components/packages:** icon name schematic should handle exceptions ([#3936](https://github.com/blackbaud/skyux/issues/3936)) ([fd4dc77](https://github.com/blackbaud/skyux/commit/fd4dc776be30b2bdc21455d53534c07651fb50ef))

## [13.0.0-alpha.12](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.11...13.0.0-alpha.12) (2025-09-12)


### ⚠ BREAKING CHANGES

* **sdk/stylelint-config-skyux:** add support for `stylelint-config-recommended-scss@16.0.1` ([#3930](https://github.com/blackbaud/skyux/issues/3930))

### Features

* add child harness method standardization prompt ([#3919](https://github.com/blackbaud/skyux/issues/3919)) ([3f3c83d](https://github.com/blackbaud/skyux/commit/3f3c83d930d889eb9d3640b73fa293ecf97c5b5d))
* **components/ag-grid:** support AG Grid 34.2 ([#3931](https://github.com/blackbaud/skyux/issues/3931)) ([45dbc45](https://github.com/blackbaud/skyux/commit/45dbc4563634c14ae116be30495c549191b758a7))
* **components/errors:** update error images to match v2 modern visual styles ([#3927](https://github.com/blackbaud/skyux/issues/3927)) ([61d67f3](https://github.com/blackbaud/skyux/commit/61d67f3d278ee75c0f864b265a75ba6429fecf32))
* **components/filter-bar:** add filter bar library and component ([#3679](https://github.com/blackbaud/skyux/issues/3679)) ([#3933](https://github.com/blackbaud/skyux/issues/3933)) ([0855c20](https://github.com/blackbaud/skyux/commit/0855c20e3601420a098b0c0b2a6f1a763394e04b))
* **components/layout:** add Copilot instruction file for Stache action button migration ([#3932](https://github.com/blackbaud/skyux/issues/3932)) ([ce6f347](https://github.com/blackbaud/skyux/commit/ce6f3477008f3e5062c5106a385b712aa309dc59))
* **sdk/stylelint-config-skyux:** add support for `stylelint-config-recommended-scss@16.0.1` ([#3930](https://github.com/blackbaud/skyux/issues/3930)) ([a6225cd](https://github.com/blackbaud/skyux/commit/a6225cd5c12de844a6ce6ec05c111ea3b51b8fff))


### Bug Fixes

* **components/ag-grid:** wrapText autoHeight columns resize correctly ([#3928](https://github.com/blackbaud/skyux/issues/3928)) ([#3929](https://github.com/blackbaud/skyux/issues/3929)) ([a55f567](https://github.com/blackbaud/skyux/commit/a55f5677db156ab7dad09c34357e13f3a62b5253))
* **components/pages:** page content has correct top space when no header actions or details are specified and links are present ([#3921](https://github.com/blackbaud/skyux/issues/3921)) ([#3924](https://github.com/blackbaud/skyux/issues/3924)) ([c553e63](https://github.com/blackbaud/skyux/commit/c553e6379fb13a4694ba727566d41d91e913ed1a))
* **sdk/skyux-eslint:** do not fix `prefer-label-text` rule if label element includes double quotes ([#3922](https://github.com/blackbaud/skyux/issues/3922)) ([#3925](https://github.com/blackbaud/skyux/issues/3925)) ([afd27c4](https://github.com/blackbaud/skyux/commit/afd27c441e87c145fbd41534a0bbff988f7ae296))

## [12.40.0](https://github.com/blackbaud/skyux/compare/12.39.0...12.40.0) (2025-09-12)


### Features

* **components/filter-bar:** add filter bar library and component ([#3679](https://github.com/blackbaud/skyux/issues/3679)) ([1c660a1](https://github.com/blackbaud/skyux/commit/1c660a169cfa08cd6b7bff4bb577274e9904c40f))


### Bug Fixes

* **components/ag-grid:** wrapText autoHeight columns resize correctly ([#3928](https://github.com/blackbaud/skyux/issues/3928)) ([59008d5](https://github.com/blackbaud/skyux/commit/59008d51f6e1e41bf54846f42c2a192c52e12be7))
* **components/pages:** page content has correct top space when no header actions or details are specified and links are present ([#3921](https://github.com/blackbaud/skyux/issues/3921)) ([5c7f431](https://github.com/blackbaud/skyux/commit/5c7f4319debf14a73cf83657fb0bb9e883427f4d))
* **sdk/skyux-eslint:** do not fix `prefer-label-text` rule if label element includes double quotes ([#3922](https://github.com/blackbaud/skyux/issues/3922)) ([17262e3](https://github.com/blackbaud/skyux/commit/17262e387ba729c8555bcac703e33b338d408558))

## [13.0.0-alpha.11](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.10...13.0.0-alpha.11) (2025-09-08)


### ⚠ BREAKING CHANGES

* **sdk/skyux-eslint:** add `prefer-disabled-attr` rule ([#3907](https://github.com/blackbaud/skyux/issues/3907)) (#3912)

### Features

* **components/indicators:** support svg sprite map in illustration ([#3883](https://github.com/blackbaud/skyux/issues/3883)) ([#3916](https://github.com/blackbaud/skyux/issues/3916)) ([b83b170](https://github.com/blackbaud/skyux/commit/b83b170683af9db35af7d3726c67d1d7fa25fae0))
* **sdk/skyux-eslint:** add `prefer-disabled-attr` rule ([#3907](https://github.com/blackbaud/skyux/issues/3907)) ([#3912](https://github.com/blackbaud/skyux/issues/3912)) ([cd8c495](https://github.com/blackbaud/skyux/commit/cd8c495e33a9e1601b456d6efd6bed8de85043e2))


### Bug Fixes

* **components/layout:** fix track expression error in text-expand-repeater ([#3908](https://github.com/blackbaud/skyux/issues/3908)) ([#3914](https://github.com/blackbaud/skyux/issues/3914)) ([f194f1b](https://github.com/blackbaud/skyux/commit/f194f1b7c1336072e7acf20613d3ea1e41002fd1))
* **components/packages:** update data view config icon when property is initialized later ([#3915](https://github.com/blackbaud/skyux/issues/3915)) ([67dbca9](https://github.com/blackbaud/skyux/commit/67dbca99b13cada000219e6b147cdf446c1d65e7))
* **components/packages:** update format when converting `sky-page-summary-key-info` ([#3901](https://github.com/blackbaud/skyux/issues/3901)) ([#3911](https://github.com/blackbaud/skyux/issues/3911)) ([0b6555e](https://github.com/blackbaud/skyux/commit/0b6555ec3140e656a844df19bed486fe4f310836))

## [12.39.0](https://github.com/blackbaud/skyux/compare/12.38.1...12.39.0) (2025-09-08)


### Features

* **components/indicators:** support svg sprite map in illustration ([#3883](https://github.com/blackbaud/skyux/issues/3883)) ([14aa440](https://github.com/blackbaud/skyux/commit/14aa440856e4486830f2fb06e8f7fafc1304d3ac))
* **sdk/skyux-eslint:** add `prefer-disabled-attr` rule ([#3907](https://github.com/blackbaud/skyux/issues/3907)) ([c9d08d5](https://github.com/blackbaud/skyux/commit/c9d08d55cf9ecc51679b0368fd7f5b9ae3ba862d))


### Bug Fixes

* **components/layout:** fix track expression error in text-expand-repeater ([#3908](https://github.com/blackbaud/skyux/issues/3908)) ([34a9889](https://github.com/blackbaud/skyux/commit/34a98897e9ef19eb9da1b49af7a5a6792d250c46))
* **components/packages:** update format when converting `sky-page-summary-key-info` ([#3901](https://github.com/blackbaud/skyux/issues/3901)) ([1a464d4](https://github.com/blackbaud/skyux/commit/1a464d49c71d7f2ee8553e848c36c7bd6c81312d))

## [13.0.0-alpha.10](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.9...13.0.0-alpha.10) (2025-09-05)


### Features

* **components/packages:** create schematic to remove fixedWidth input on sky-icon ([#3895](https://github.com/blackbaud/skyux/issues/3895)) ([1d6850d](https://github.com/blackbaud/skyux/commit/1d6850db02924449f2bb3c655b02e9fdb753dcaf))
* **components/packages:** create schematic to update data view config icon ([#3902](https://github.com/blackbaud/skyux/issues/3902)) ([675c81f](https://github.com/blackbaud/skyux/commit/675c81f0d1fe4e00a36fb416cdcb5a6270532a26))


### Bug Fixes

* **components/docs-tools:** allow scrolling away from the anchor position ([#3896](https://github.com/blackbaud/skyux/issues/3896)) ([#3899](https://github.com/blackbaud/skyux/issues/3899)) ([e204bf9](https://github.com/blackbaud/skyux/commit/e204bf9d840a4534aec6fd42fe8334d6eee4e4dd))
* **components/lookup:** add transformations for boolean inputs ([#3890](https://github.com/blackbaud/skyux/issues/3890)) ([#3900](https://github.com/blackbaud/skyux/issues/3900)) ([871af15](https://github.com/blackbaud/skyux/commit/871af152df94286b200bd968ef1b5438059b4ad8))
* **components/manifest:** include `ModelSignal` in directive properties metadata ([#3903](https://github.com/blackbaud/skyux/issues/3903)) ([#3905](https://github.com/blackbaud/skyux/issues/3905)) ([702f702](https://github.com/blackbaud/skyux/commit/702f7026d1d2f2ed63026d167cf697b791ea24ad))
* **sdk/skyux-eslint:** do not apply fix for `prefer-label-text` rule when label element uses control flow syntax ([#3904](https://github.com/blackbaud/skyux/issues/3904)) ([#3906](https://github.com/blackbaud/skyux/issues/3906)) ([2f46ce2](https://github.com/blackbaud/skyux/commit/2f46ce29ddb9d769cd74b6b2dee2ad2acbb99b2f))
* viewkeeper and summary action bar use correct fallback values for css calculations using a fallback for a custom property ([#3888](https://github.com/blackbaud/skyux/issues/3888)) ([#3893](https://github.com/blackbaud/skyux/issues/3893)) ([faccc8b](https://github.com/blackbaud/skyux/commit/faccc8b927eb80e647ed9e90140d095c0be99b11))

## [12.38.1](https://github.com/blackbaud/skyux/compare/12.38.0...12.38.1) (2025-09-05)


### Bug Fixes

* **components/docs-tools:** allow scrolling away from the anchor position ([#3896](https://github.com/blackbaud/skyux/issues/3896)) ([c6e436e](https://github.com/blackbaud/skyux/commit/c6e436e263649f277ec0b3f97d30dc0910e368f8))
* **components/lookup:** add transformations for boolean inputs ([#3890](https://github.com/blackbaud/skyux/issues/3890)) ([d8daa5a](https://github.com/blackbaud/skyux/commit/d8daa5a2ed325713f56a5cbfa9390304c56db63c))
* **components/manifest:** include `ModelSignal` in directive properties metadata ([#3903](https://github.com/blackbaud/skyux/issues/3903)) ([6510df3](https://github.com/blackbaud/skyux/commit/6510df3a6db80abfba2d61dbbc5766bc249c46ae))
* **sdk/skyux-eslint:** do not apply fix for `prefer-label-text` rule when label element uses control flow syntax ([#3904](https://github.com/blackbaud/skyux/issues/3904)) ([3a0778f](https://github.com/blackbaud/skyux/commit/3a0778f920c23340658caa6ccf83d6ac3eb598b2))

## [12.38.0](https://github.com/blackbaud/skyux/compare/12.37.0...12.38.0) (2025-09-03)


### Features

* **components/select-field:** create instructions to convert select-field to lookup ([#3766](https://github.com/blackbaud/skyux/issues/3766)) ([9354e54](https://github.com/blackbaud/skyux/commit/9354e54fb7e365cedca58117aeef4d436a6f20da))


### Bug Fixes

* **sdk/skyux-stylelint:** use correct documentation link for rules ([#3881](https://github.com/blackbaud/skyux/issues/3881)) ([8220b82](https://github.com/blackbaud/skyux/commit/8220b8241156feb0317693ffcdbb3dbbf8323584))
* update tokens package, use correct tokens ([#3880](https://github.com/blackbaud/skyux/issues/3880)) ([e8cbd18](https://github.com/blackbaud/skyux/commit/e8cbd182788069aa7a0ab81556f75a9735f84820))
* viewkeeper and summary action bar use correct fallback values for css calculations using a fallback for a custom property ([#3888](https://github.com/blackbaud/skyux/issues/3888)) ([65286a1](https://github.com/blackbaud/skyux/commit/65286a1ea9a3b04315a921d19896b49535c5780a))

## [13.0.0-alpha.9](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.8...13.0.0-alpha.9) (2025-09-03)


### ⚠ BREAKING CHANGES

* child harness methods standardization ([#3854](https://github.com/blackbaud/skyux/issues/3854))

### Features

* child harness methods standardization ([#3854](https://github.com/blackbaud/skyux/issues/3854)) ([38806f3](https://github.com/blackbaud/skyux/commit/38806f3a865c1e33d4832d84fe5eba8eb42b1b8b))
* **components/select-field:** create instructions to convert select-field to lookup ([#3766](https://github.com/blackbaud/skyux/issues/3766)) ([#3892](https://github.com/blackbaud/skyux/issues/3892)) ([110a9e2](https://github.com/blackbaud/skyux/commit/110a9e26f9f19bdde8dbc4159353d4a14eb56b8d))


### Bug Fixes

* **components/tabs:** vertical tab group padding does not jump during open and close animations ([#3884](https://github.com/blackbaud/skyux/issues/3884)) ([88ea5ce](https://github.com/blackbaud/skyux/commit/88ea5ceea1f1650d96b919e728e28405fab88f98))
* **sdk/skyux-stylelint:** use correct documentation link for rules ([#3881](https://github.com/blackbaud/skyux/issues/3881)) ([#3886](https://github.com/blackbaud/skyux/issues/3886)) ([a11aae7](https://github.com/blackbaud/skyux/commit/a11aae7e5243ef2a26765e3b0cbe1c7efbbff8da))
* update tokens package, use correct tokens ([#3880](https://github.com/blackbaud/skyux/issues/3880)) ([#3889](https://github.com/blackbaud/skyux/issues/3889)) ([c332290](https://github.com/blackbaud/skyux/commit/c332290c8393621f0b355efd91b863dd66cb8dd4))

## [13.0.0-alpha.8](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.7...13.0.0-alpha.8) (2025-08-26)


### Features

* **components/packages:** create schematic to fix deep imports ([#3872](https://github.com/blackbaud/skyux/issues/3872)) ([914b1a9](https://github.com/blackbaud/skyux/commit/914b1a9f1a22919fabddc1707ad033cb23e407ed))
* **components/tabs:** add code example for vertical tabs with both grouped and ungrouped tabs ([#3868](https://github.com/blackbaud/skyux/issues/3868)) ([73d0c62](https://github.com/blackbaud/skyux/commit/73d0c62d846c683c7196ea17062412111a5e8d66))
* **components/tabs:** vertical tab groups and top level tabs are aligned and use new interactive states ([#3864](https://github.com/blackbaud/skyux/issues/3864)) ([5d7c9e5](https://github.com/blackbaud/skyux/commit/5d7c9e5056336c08327e4347fbd5a48e755b43a1))
* pull in latest design tokens ([#3867](https://github.com/blackbaud/skyux/issues/3867)) ([#3871](https://github.com/blackbaud/skyux/issues/3871)) ([83d16bd](https://github.com/blackbaud/skyux/commit/83d16bd9505b1f44b371f7214ba0dbd0ee9b0231))
* **sdk/stylelint-config-skyux:** add `no-sky-theme-imports` rule to prevent imports from `@skyux/theme/scss/*` in stylesheets ([#3855](https://github.com/blackbaud/skyux/issues/3855)) ([#3875](https://github.com/blackbaud/skyux/issues/3875)) ([47be048](https://github.com/blackbaud/skyux/commit/47be048fa7d2995b24b2bd3c45374437d4094c71))


### Bug Fixes

* **components/ag-grid:** row delete destroy should not affect other overlays ([#3861](https://github.com/blackbaud/skyux/issues/3861)) ([#3862](https://github.com/blackbaud/skyux/issues/3862)) ([fd24fbc](https://github.com/blackbaud/skyux/commit/fd24fbc2359b6e9ae1bff12a20a8a5f6a153202e))
* **components/docs-tools:** scroll to header on page load ([#3869](https://github.com/blackbaud/skyux/issues/3869)) ([#3873](https://github.com/blackbaud/skyux/issues/3873)) ([29287d1](https://github.com/blackbaud/skyux/commit/29287d1a50a70b953f9778b44b74d27c06388e07))

## [12.37.0](https://github.com/blackbaud/skyux/compare/12.36.0...12.37.0) (2025-08-26)


### Features

* pull in latest design tokens ([#3867](https://github.com/blackbaud/skyux/issues/3867)) ([2cc985a](https://github.com/blackbaud/skyux/commit/2cc985a12898fa3ce9e7f9a1ab442e50cbd9694f))
* **sdk/stylelint-config-skyux:** add `no-sky-theme-imports` rule to prevent imports from `@skyux/theme/scss/*` in stylesheets ([#3855](https://github.com/blackbaud/skyux/issues/3855)) ([4b20671](https://github.com/blackbaud/skyux/commit/4b20671b9043a11a1c303957217bdd9c2ec9a9cd))


### Bug Fixes

* **components/docs-tools:** scroll to header on page load ([#3869](https://github.com/blackbaud/skyux/issues/3869)) ([4c57af7](https://github.com/blackbaud/skyux/commit/4c57af78acd8cd5174e6cb195a6822652513e29c))

## [12.36.0](https://github.com/blackbaud/skyux/compare/12.35.0...12.36.0) (2025-08-22)


### Features

* **sdk/stylelint-config-skyux:** add `no-ng-deep` rule to prevent usage of `::ng-deep` in stylesheets ([#3853](https://github.com/blackbaud/skyux/issues/3853)) ([1da93d3](https://github.com/blackbaud/skyux/commit/1da93d37600e4ab99a3613ec47fd6d8dea4c0cb6))
* **sdk/stylelint-config-skyux:** add `no-static-color-values` rule to prevent usage of static color values in stylesheets ([#3851](https://github.com/blackbaud/skyux/issues/3851)) ([a7e3dda](https://github.com/blackbaud/skyux/commit/a7e3ddac85dc2459f98270dddc3586e267c2339d))


### Bug Fixes

* **components/ag-grid:** row delete destroy should not affect other overlays ([#3861](https://github.com/blackbaud/skyux/issues/3861)) ([4db734e](https://github.com/blackbaud/skyux/commit/4db734eb3e305955eaa847af664c8478d4f7cdf6))

## [13.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.6...13.0.0-alpha.7) (2025-08-21)


### Features

* **sdk/stylelint-config-skyux:** add `no-ng-deep` rule to prevent usage of `::ng-deep` in stylesheets ([#3853](https://github.com/blackbaud/skyux/issues/3853)) ([#3857](https://github.com/blackbaud/skyux/issues/3857)) ([1aea3ee](https://github.com/blackbaud/skyux/commit/1aea3eef40ef5e369a49626827fc4f4fc4ab0538))
* **sdk/stylelint-config-skyux:** add `no-static-color-values` rule to prevent usage of static color values in stylesheets ([#3851](https://github.com/blackbaud/skyux/issues/3851)) ([#3852](https://github.com/blackbaud/skyux/issues/3852)) ([138dfa4](https://github.com/blackbaud/skyux/commit/138dfa4e2e18924a5410c221a8790c75e68452d9))


### Bug Fixes

* deprecate `@skyux-sdk/prettier-schematics` and `@skyux-sdk/eslint-config` ([#3859](https://github.com/blackbaud/skyux/issues/3859)) ([396f7dd](https://github.com/blackbaud/skyux/commit/396f7dd4d558453f23aad76d31f416c2ad7af0b4))

## [13.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.5...13.0.0-alpha.6) (2025-08-19)


### ⚠ BREAKING CHANGES

* make `@skyux-sdk/testing` an optional peer dependency; deprecate legacy testing fixtures ([#3840](https://github.com/blackbaud/skyux/issues/3840))
* **sdk/eslint-config:** add prompt to `ng add` schematic to install `eslint-config-skyux` instead ([#3845](https://github.com/blackbaud/skyux/issues/3845))
* **sdk/eslint-config-skyux:** re-enable `@angular-eslint/prefer-standalone` ESLint rule ([#3837](https://github.com/blackbaud/skyux/issues/3837))
* **components/ag-grid:** AG Grid 33 is no longer supported.

### Features

* **components/ag-grid:** support AG Grid 34 ([#3834](https://github.com/blackbaud/skyux/issues/3834)) ([22a65e7](https://github.com/blackbaud/skyux/commit/22a65e7fe84331dd91546894abca0dee36d8b0f3))
* **components/packages:** create schematic to convert progress-indicator wizard to tabs wizard ([#3814](https://github.com/blackbaud/skyux/issues/3814)) ([#3847](https://github.com/blackbaud/skyux/issues/3847)) ([1311481](https://github.com/blackbaud/skyux/commit/1311481431429a61a1d64011b223993c11d99277))
* **sdk/eslint-config:** add prompt to `ng add` schematic to install `eslint-config-skyux` instead ([#3845](https://github.com/blackbaud/skyux/issues/3845)) ([915cb93](https://github.com/blackbaud/skyux/commit/915cb93f9541f86ef0391e9efa2bdb86b7034729))


### Bug Fixes

* **components/code-examples:** add popover example for help inline component ([#3753](https://github.com/blackbaud/skyux/issues/3753)) ([#3828](https://github.com/blackbaud/skyux/issues/3828)) ([001f033](https://github.com/blackbaud/skyux/commit/001f033948fe0c4a6497d212c732f3c497a65261))
* **components/core:** unify autofit context behavior in SkyAffixer ([#3821](https://github.com/blackbaud/skyux/issues/3821)) ([#3827](https://github.com/blackbaud/skyux/issues/3827)) ([8e28385](https://github.com/blackbaud/skyux/commit/8e28385014790586abaf2660e0e2266045337adf))
* make `@skyux-sdk/testing` an optional peer dependency; deprecate legacy testing fixtures ([#3840](https://github.com/blackbaud/skyux/issues/3840)) ([65f8d6e](https://github.com/blackbaud/skyux/commit/65f8d6ef727a5d1700be58f59c213e78a3be2fa5))
* **sdk/eslint-config-skyux:** re-enable `@angular-eslint/prefer-standalone` ESLint rule ([#3837](https://github.com/blackbaud/skyux/issues/3837)) ([d8987ad](https://github.com/blackbaud/skyux/commit/d8987adc099fc280ec83fe793220860faf79d88c))

## [12.35.0](https://github.com/blackbaud/skyux/compare/12.34.0...12.35.0) (2025-08-19)


### Features

* **components/packages:** create schematic to convert progress-indicator wizard to tabs wizard ([#3814](https://github.com/blackbaud/skyux/issues/3814)) ([40b8d68](https://github.com/blackbaud/skyux/commit/40b8d68bd172dd80b00b4cf61f6357efc81d9662))

## [12.34.0](https://github.com/blackbaud/skyux/compare/12.33.0...12.34.0) (2025-08-18)


### Features

* **components/theme:** use base and blackbaud stylesheets ([#3836](https://github.com/blackbaud/skyux/issues/3836)) ([5abc879](https://github.com/blackbaud/skyux/commit/5abc8796887e3cac33c147035d934a365be5c28c))

## [13.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.4...13.0.0-alpha.5) (2025-08-16)


### ⚠ BREAKING CHANGES

* **components/layout:** deprecated page component has been removed and consumers should use the page component in the pages library ([#3824](https://github.com/blackbaud/skyux/issues/3824))
* **components/icon:** remove deprecated `icon`, `iconType`, `size`, and `fixedWidth` inputs from icons in favor of `iconName` and `iconSize` ([#3804](https://github.com/blackbaud/skyux/issues/3804))
* **components/theme:** remove the `--sky-category-color-light-blue` custom property in favor of `--sky-category-color-green` and add a schematic to convert existing usages ([#3805](https://github.com/blackbaud/skyux/issues/3805))

### Features

* **components/icon:** remove deprecated `icon`, `iconType`, `size`, and `fixedWidth` inputs from icons in favor of `iconName` and `iconSize` ([#3804](https://github.com/blackbaud/skyux/issues/3804)) ([d4938a0](https://github.com/blackbaud/skyux/commit/d4938a01c9213cb832d2027965255bb38ee95f27))
* **components/layout:** deprecated page component has been removed and consumers should use the page component in the pages library ([#3824](https://github.com/blackbaud/skyux/issues/3824)) ([e1b780c](https://github.com/blackbaud/skyux/commit/e1b780cbbe1c8f28d469bfeb58402137399b1816))
* **components/theme:** add title and favicon support to brand ([#3815](https://github.com/blackbaud/skyux/issues/3815)) ([#3818](https://github.com/blackbaud/skyux/issues/3818)) ([fcaec23](https://github.com/blackbaud/skyux/commit/fcaec2303c6f6b9678441e1147b564f031b0a455))
* **components/theme:** modern v2 styles are now the styles rendered for modern theme when no brand is applied ([#3829](https://github.com/blackbaud/skyux/issues/3829)) ([a323b13](https://github.com/blackbaud/skyux/commit/a323b13c0daf94f31a56bbef74409fb3304c6c31))
* **components/theme:** remove the `--sky-category-color-light-blue` custom property in favor of `--sky-category-color-green` and add a schematic to convert existing usages ([#3805](https://github.com/blackbaud/skyux/issues/3805)) ([f3ec92d](https://github.com/blackbaud/skyux/commit/f3ec92d27f675fda52dd34d2520ab95034bd5eb3))
* **components/theme:** use base and blackbaud stylesheets ([#3831](https://github.com/blackbaud/skyux/issues/3831)) ([f86c6db](https://github.com/blackbaud/skyux/commit/f86c6db70c70d7192c5c7958f76cc5b615e56401))


### Bug Fixes

* **components/packages:** add dependency if necessary for convert-page-summary-to-page-header schematic ([#3816](https://github.com/blackbaud/skyux/issues/3816)) ([#3819](https://github.com/blackbaud/skyux/issues/3819)) ([cefbddc](https://github.com/blackbaud/skyux/commit/cefbddcceb3910c73f0f7e0a0f524840030f6f8c))
* **components/packages:** adjust spacing generated by convert-page-summary-to-page-header schematic ([#3808](https://github.com/blackbaud/skyux/issues/3808)) ([#3811](https://github.com/blackbaud/skyux/issues/3811)) ([b575468](https://github.com/blackbaud/skyux/commit/b5754687f2043a836b6ca7a018b65d11145c249d))
* **components/pages:** flexbox layout should grow for sky-page-header-details ([#3823](https://github.com/blackbaud/skyux/issues/3823)) ([#3825](https://github.com/blackbaud/skyux/issues/3825)) ([e53fa26](https://github.com/blackbaud/skyux/commit/e53fa2631d1aed367fc518daa82280ac12cfb256))
* **components/popovers:** use microtask to resolve positioning issue in Safari browser ([#3820](https://github.com/blackbaud/skyux/issues/3820)) ([#3822](https://github.com/blackbaud/skyux/issues/3822)) ([dcede90](https://github.com/blackbaud/skyux/commit/dcede907884f11da97bca41321026dff86df359d))

## [12.33.0](https://github.com/blackbaud/skyux/compare/12.32.1...12.33.0) (2025-08-14)


### Features

* **components/theme:** add title and favicon support to brand ([#3815](https://github.com/blackbaud/skyux/issues/3815)) ([7154e5e](https://github.com/blackbaud/skyux/commit/7154e5e29604de019f288e930ff818d2ce7f63b1))


### Bug Fixes

* ag-grid headers are correctly styled when within a page component with a list layout ([#3830](https://github.com/blackbaud/skyux/issues/3830)) ([20f3457](https://github.com/blackbaud/skyux/commit/20f3457d7ba2dc87db7e6d13af3449946496d7be))
* **components/code-examples:** add popover example for help inline component ([#3753](https://github.com/blackbaud/skyux/issues/3753)) ([ac7c59e](https://github.com/blackbaud/skyux/commit/ac7c59e790bfbdf359d7e1501d5e59de969d6816))
* **components/core:** unify autofit context behavior in SkyAffixer ([#3821](https://github.com/blackbaud/skyux/issues/3821)) ([77db68e](https://github.com/blackbaud/skyux/commit/77db68e25b44e531934cb14bc71878db21e610b3))
* **components/packages:** add dependency if necessary for convert-page-summary-to-page-header schematic ([#3816](https://github.com/blackbaud/skyux/issues/3816)) ([c7a3608](https://github.com/blackbaud/skyux/commit/c7a3608046f05d37d8eb4cf107a3af684790b0cd))
* **components/pages:** flexbox layout should grow for sky-page-header-details ([#3823](https://github.com/blackbaud/skyux/issues/3823)) ([b7c7eea](https://github.com/blackbaud/skyux/commit/b7c7eea25bb4e4c99b69f98af34d19bd6bfb35df))
* **components/popovers:** use microtask to resolve positioning issue in Safari browser ([#3820](https://github.com/blackbaud/skyux/issues/3820)) ([fe488d4](https://github.com/blackbaud/skyux/commit/fe488d481d01fb790307cbf24f94955f58659fe1))

## [12.32.1](https://github.com/blackbaud/skyux/compare/12.32.0...12.32.1) (2025-08-11)


### Bug Fixes

* ag-grid headers are correctly styled when within a page component ([#3803](https://github.com/blackbaud/skyux/issues/3803)) ([acc376d](https://github.com/blackbaud/skyux/commit/acc376d77e81b88881a4e73cd97d8a3933c34f19))
* **components/packages:** adjust spacing generated by convert-page-summary-to-page-header schematic ([#3808](https://github.com/blackbaud/skyux/issues/3808)) ([589d75b](https://github.com/blackbaud/skyux/commit/589d75b20e52f6736ba89b7f208afc1fc677c52b))

## [13.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.3...13.0.0-alpha.4) (2025-08-08)


### ⚠ BREAKING CHANGES

* **components/forms:** remove deprecated `icon` input from checkboxes in favor of `iconName` ([#3802](https://github.com/blackbaud/skyux/issues/3802))
* **components/forms:** remove deprecated `icon` input from radios in favor of `iconName` ([#3796](https://github.com/blackbaud/skyux/issues/3796))
* remove modern v1 support from sectioned form, split view, tabs, text editor, theme, tile, toast, and vertical tabs ([#3787](https://github.com/blackbaud/skyux/issues/3787))
* remove modern v1 support from alert, box, card, chevron, description list, expansion indicator, filter, infinite scroll, inline form, label, paging, repeater, status indicator, sort, toolbar, and wait ([#3785](https://github.com/blackbaud/skyux/issues/3785))
* **components/layout:** remove deprecated `iconType` input from the action button icon in favor of `iconName` ([#3793](https://github.com/blackbaud/skyux/issues/3793))
* remove modern v1 support from autocomplete, confirm, country field, dropdown, lookup, modal, navbar, phone field, popover, progress indicator, and search ([#3786](https://github.com/blackbaud/skyux/issues/3786))
* **components/data-manager:** remove deprecated `icon` input from the data view config in favor of `iconName` ([#3792](https://github.com/blackbaud/skyux/issues/3792))
* remove modern v1 support from character count, checkbox, data manager, datepicker, field group, file attachment, file drop, flyout, input box, radio, selection box, timepicker, and toggle switch ([#3783](https://github.com/blackbaud/skyux/issues/3783))
* remove modern v1 support from ag-grid, avatar, colorpicker, summary action bar, and tree view ([#3780](https://github.com/blackbaud/skyux/issues/3780))

### Features

* add container background color to default theme ([#3732](https://github.com/blackbaud/skyux/issues/3732)) ([#3745](https://github.com/blackbaud/skyux/issues/3745)) ([dd2f79b](https://github.com/blackbaud/skyux/commit/dd2f79b23c2d286fc29e30f02bdf98c8f64b1b33))
* certain items have a dimmed background color when used within a fit or list page or tab layout ([#3701](https://github.com/blackbaud/skyux/issues/3701)) ([#3711](https://github.com/blackbaud/skyux/issues/3711)) ([562b1c9](https://github.com/blackbaud/skyux/commit/562b1c97b2f8f4603c578e1a60ee2694135855fe))
* **components/ag-grid:** use component tokens for cell spacing ([#3713](https://github.com/blackbaud/skyux/issues/3713)) ([#3719](https://github.com/blackbaud/skyux/issues/3719)) ([d6c0ac5](https://github.com/blackbaud/skyux/commit/d6c0ac58c0a53f251c44d4f7dca8338b4fae3cee))
* **components/data-manager:** remove deprecated `icon` input from the data view config in favor of `iconName` ([#3792](https://github.com/blackbaud/skyux/issues/3792)) ([bb84f57](https://github.com/blackbaud/skyux/commit/bb84f57508250da387f00cc7dde797d3b5cd4da7))
* **components/forms:** checkbox uses a component token to set its border radius in modern theme ([#3763](https://github.com/blackbaud/skyux/issues/3763)) ([#3775](https://github.com/blackbaud/skyux/issues/3775)) ([a34afb2](https://github.com/blackbaud/skyux/commit/a34afb2f455dcf78b46bf8ad6b1a2126b5ca4599))
* **components/forms:** disabled state icon colors in modern v2 ([#3791](https://github.com/blackbaud/skyux/issues/3791)) ([#3794](https://github.com/blackbaud/skyux/issues/3794)) ([f3f84c1](https://github.com/blackbaud/skyux/commit/f3f84c1fe815176cbbdb83dd250013fb69cbb27e))
* **components/forms:** remove deprecated `icon` input from checkboxes in favor of `iconName` ([#3802](https://github.com/blackbaud/skyux/issues/3802)) ([73e55d7](https://github.com/blackbaud/skyux/commit/73e55d769bdc46071fc4f474462e19153ffa7146))
* **components/forms:** remove deprecated `icon` input from radios in favor of `iconName` ([#3796](https://github.com/blackbaud/skyux/issues/3796)) ([a7d24ae](https://github.com/blackbaud/skyux/commit/a7d24aefd80894d0ee74eb3e41610bb230e2ddaa))
* **components/indicators:** use correct label line height ([#3710](https://github.com/blackbaud/skyux/issues/3710)) ([#3712](https://github.com/blackbaud/skyux/issues/3712)) ([f5bea20](https://github.com/blackbaud/skyux/commit/f5bea2034863df1a680402a1637d55237d01de6d))
* **components/layout:** remove deprecated `iconType` input from the action button icon in favor of `iconName` ([#3793](https://github.com/blackbaud/skyux/issues/3793)) ([742fcfb](https://github.com/blackbaud/skyux/commit/742fcfb021f4ec6668bc22b54b1801571be2b8e1))
* **components/layout:** tokenize card styles ([#3703](https://github.com/blackbaud/skyux/issues/3703)) ([#3706](https://github.com/blackbaud/skyux/issues/3706)) ([3a4e4ee](https://github.com/blackbaud/skyux/commit/3a4e4ee0c6585449b205da5e39c12ae0885e4809))
* **components/lists:** remove hover state from selected sort item ([#3730](https://github.com/blackbaud/skyux/issues/3730)) ([#3743](https://github.com/blackbaud/skyux/issues/3743)) ([6b8614f](https://github.com/blackbaud/skyux/commit/6b8614ffa562bd2b5bb8d214a756531bfa4cf088))
* **components/lists:** tokenize list view grid styles ([#3751](https://github.com/blackbaud/skyux/issues/3751)) ([472ba60](https://github.com/blackbaud/skyux/commit/472ba60af2d407fdb6355eb4182fd498b3f05bc9))
* **components/lookup:** lookup no longer displays a search icon when `showMore` is not enabled ([#3714](https://github.com/blackbaud/skyux/issues/3714)) ([20ea8df](https://github.com/blackbaud/skyux/commit/20ea8df174a05c091957522989a2787ed8beb999))
* **components/packages:** create schematic to convert page-summary to page-header ([#3784](https://github.com/blackbaud/skyux/issues/3784)) ([#3789](https://github.com/blackbaud/skyux/issues/3789)) ([9f7a681](https://github.com/blackbaud/skyux/commit/9f7a681f2d29d65842b25372feec5d4eeca8fe40))
* **components/split-view:** add responsive padding around repeater in split view drawer ([#3747](https://github.com/blackbaud/skyux/issues/3747)) ([#3777](https://github.com/blackbaud/skyux/issues/3777)) ([abc3379](https://github.com/blackbaud/skyux/commit/abc3379c16fc18fa12be63bf7be74e8db5c54c3e))
* **components/tabs:** add token for disabled tabs in wizard ([#3725](https://github.com/blackbaud/skyux/issues/3725)) ([#3731](https://github.com/blackbaud/skyux/issues/3731)) ([b037a0a](https://github.com/blackbaud/skyux/commit/b037a0a8a4190935c7234ef35257b16724e1b731))
* **components/tabs:** tab dropdowns have interactive state styles in v2 modern ([#3721](https://github.com/blackbaud/skyux/issues/3721)) ([#3735](https://github.com/blackbaud/skyux/issues/3735)) ([e388c86](https://github.com/blackbaud/skyux/commit/e388c8639eee50cd12b990b7d56a77e2d422680d))
* **components/theme:** allow undefined value to be passed to SkyThemeService.setThemeBrand() to clear branding ([#3760](https://github.com/blackbaud/skyux/issues/3760)) ([#3762](https://github.com/blackbaud/skyux/issues/3762)) ([0604cb5](https://github.com/blackbaud/skyux/commit/0604cb5cb03735e0444d4952f621aa00c81b727d))
* **components/theme:** update tokens from `page` to `layout`  ([#3761](https://github.com/blackbaud/skyux/issues/3761)) ([#3772](https://github.com/blackbaud/skyux/issues/3772)) ([17c6bce](https://github.com/blackbaud/skyux/commit/17c6bce1188c5988b41c6fdf917a9d995e9be7eb))
* remove `background-color` from inline buttons for all states ([#3696](https://github.com/blackbaud/skyux/issues/3696)) ([#3702](https://github.com/blackbaud/skyux/issues/3702)) ([8978a78](https://github.com/blackbaud/skyux/commit/8978a78173de31dbbe192c1133ec5375f890a9cf))
* remove modern v1 support from ag-grid, avatar, colorpicker, summary action bar, and tree view ([#3780](https://github.com/blackbaud/skyux/issues/3780)) ([8b1996e](https://github.com/blackbaud/skyux/commit/8b1996e2aeaaa8331a58717051f5c2a37545e0ef))
* remove modern v1 support from alert, box, card, chevron, description list, expansion indicator, filter, infinite scroll, inline form, label, paging, repeater, status indicator, sort, toolbar, and wait ([#3785](https://github.com/blackbaud/skyux/issues/3785)) ([9f2d48e](https://github.com/blackbaud/skyux/commit/9f2d48e071d6fd689ea65cfe38275765eb73cfc9))
* remove modern v1 support from autocomplete, confirm, country field, dropdown, lookup, modal, navbar, phone field, popover, progress indicator, and search ([#3786](https://github.com/blackbaud/skyux/issues/3786)) ([9679202](https://github.com/blackbaud/skyux/commit/9679202529b1285e7fa8ee0039b54fa6d78998a8))
* remove modern v1 support from character count, checkbox, data manager, datepicker, field group, file attachment, file drop, flyout, input box, radio, selection box, timepicker, and toggle switch ([#3783](https://github.com/blackbaud/skyux/issues/3783)) ([5d61e7f](https://github.com/blackbaud/skyux/commit/5d61e7f227c2967d7a91b04526494767ffb81406))
* remove modern v1 support from sectioned form, split view, tabs, text editor, theme, tile, toast, and vertical tabs ([#3787](https://github.com/blackbaud/skyux/issues/3787)) ([8441a4c](https://github.com/blackbaud/skyux/commit/8441a4ccae9ec56516f8615b553fa21a21a46bc6))
* replace `font-weight` tokens with `font-style` ([#3687](https://github.com/blackbaud/skyux/issues/3687)) ([#3708](https://github.com/blackbaud/skyux/issues/3708)) ([586d325](https://github.com/blackbaud/skyux/commit/586d325631ed0b9d71b3f8603b9fb777f84b712e))
* use gradient background for selected switches in modern v2 ([#3788](https://github.com/blackbaud/skyux/issues/3788)) ([#3790](https://github.com/blackbaud/skyux/issues/3790)) ([78e15af](https://github.com/blackbaud/skyux/commit/78e15afbe278634c5b7de6d655f84ba39287eb8c))


### Bug Fixes

* **components/angular-tree-component:** tree view uses nav color tokens in v2 modern ([#3716](https://github.com/blackbaud/skyux/issues/3716)) ([#3722](https://github.com/blackbaud/skyux/issues/3722)) ([a38fd80](https://github.com/blackbaud/skyux/commit/a38fd80714fe0843c2fddda882362578cd9d8791))
* **components/datetime:** datepicker callendar header uses standard button styles in v2 modern ([#3707](https://github.com/blackbaud/skyux/issues/3707)) ([#3715](https://github.com/blackbaud/skyux/issues/3715)) ([7abaa78](https://github.com/blackbaud/skyux/commit/7abaa7893036a8bac2d815ce246953f805fb155f))
* **components/datetime:** timepicker buttons use a set size in v2 modern ([#3742](https://github.com/blackbaud/skyux/issues/3742)) ([#3755](https://github.com/blackbaud/skyux/issues/3755)) ([9166dd3](https://github.com/blackbaud/skyux/commit/9166dd33e39701eaa4b174331fc95f01334649f8))
* **components/forms:** radio buttons do not use interactive styling when checked in v2 modern ([#3746](https://github.com/blackbaud/skyux/issues/3746)) ([#3754](https://github.com/blackbaud/skyux/issues/3754)) ([403aa5b](https://github.com/blackbaud/skyux/commit/403aa5b6be4f0647f709d468a2274735be9597f8))
* **components/forms:** selection box uses interactive states in v2 modern ([#3736](https://github.com/blackbaud/skyux/issues/3736)) ([#3758](https://github.com/blackbaud/skyux/issues/3758)) ([05b1fab](https://github.com/blackbaud/skyux/commit/05b1fab3855da58d0dc339ffa79db44d7d588530))
* **components/forms:** toggle has a base background color in v2 modern ([#3694](https://github.com/blackbaud/skyux/issues/3694)) ([#3697](https://github.com/blackbaud/skyux/issues/3697)) ([1eb5c84](https://github.com/blackbaud/skyux/commit/1eb5c8493bc2751d3abf9b4b70f0436ac0cb4a2b))
* **components/forms:** toggle switch uses active border width token in v2 modern ([#3717](https://github.com/blackbaud/skyux/issues/3717)) ([#3720](https://github.com/blackbaud/skyux/issues/3720)) ([7ace669](https://github.com/blackbaud/skyux/commit/7ace66943cf9fa9ae2b747df6324d912a5a2e823))
* **components/lookup:** search uses secondary border and background color tokens in v2 modern ([#3759](https://github.com/blackbaud/skyux/issues/3759)) ([#3768](https://github.com/blackbaud/skyux/issues/3768)) ([05b4ca8](https://github.com/blackbaud/skyux/commit/05b4ca8672094ca7e397ac20c1392ae12473a1fd))
* **components/tabs:** dropdown tab menu uses medium left selected border in v2 modern ([#3726](https://github.com/blackbaud/skyux/issues/3726)) ([#3733](https://github.com/blackbaud/skyux/issues/3733)) ([ee75987](https://github.com/blackbaud/skyux/commit/ee759873acb6c09bb66fe1946a047e3f2f965b8d))
* **components/tabs:** selected vertical tabs do not show the hover and active interactive state in v2 modern ([#3728](https://github.com/blackbaud/skyux/issues/3728)) ([#3734](https://github.com/blackbaud/skyux/issues/3734)) ([b0deedf](https://github.com/blackbaud/skyux/commit/b0deedf04f13f1e1808d19d73766e27b087128f3))
* **components/tabs:** tab close buttons have border radius and no browser outline in v2 modern ([#3724](https://github.com/blackbaud/skyux/issues/3724)) ([#3727](https://github.com/blackbaud/skyux/issues/3727)) ([40705c8](https://github.com/blackbaud/skyux/commit/40705c8ffff8c3dfa1a21bbd463f2870a64331b5))
* **components/text-editor:** remove `background-color` to show border and change spacing token from `xl` to `m` ([#3729](https://github.com/blackbaud/skyux/issues/3729)) ([#3737](https://github.com/blackbaud/skyux/issues/3737)) ([e0877e4](https://github.com/blackbaud/skyux/commit/e0877e441b47455f97c3943b7d2fd75d86bdadad))
* **components/theme:** components using the layout host use component tokens for link area margin ([#3740](https://github.com/blackbaud/skyux/issues/3740)) ([#3750](https://github.com/blackbaud/skyux/issues/3750)) ([e7d3172](https://github.com/blackbaud/skyux/commit/e7d31722e060eca160255860e6b2b5dee0979b84))
* **components/theme:** icon switch components are sized based on the icon size in v2 modern ([#3723](https://github.com/blackbaud/skyux/issues/3723)) ([#3741](https://github.com/blackbaud/skyux/issues/3741)) ([44cb275](https://github.com/blackbaud/skyux/commit/44cb275d99936f754f51726bdf9935755cdf3b9e))
* **components/tiles:** tile box shadows are not clipped on xs breakpoints and block layout host configurations ([#3748](https://github.com/blackbaud/skyux/issues/3748)) ([#3752](https://github.com/blackbaud/skyux/issues/3752)) ([b49bcde](https://github.com/blackbaud/skyux/commit/b49bcde81da789fd6c0636b753c8c48c20e79a76))

## [12.32.0](https://github.com/blackbaud/skyux/compare/12.31.0...12.32.0) (2025-08-06)


### Features

* **components/forms:** checkbox uses a component token to set its border radius in modern theme ([#3763](https://github.com/blackbaud/skyux/issues/3763)) ([cf17f83](https://github.com/blackbaud/skyux/commit/cf17f838a6809ffe55ae6154f0515138308612bc))
* **components/forms:** disabled state icon colors in modern v2 ([#3791](https://github.com/blackbaud/skyux/issues/3791)) ([697c087](https://github.com/blackbaud/skyux/commit/697c087889d47a3988bd2da2f748ea73199770b1))
* **components/packages:** create schematic to convert page-summary to page-header ([#3784](https://github.com/blackbaud/skyux/issues/3784)) ([4546353](https://github.com/blackbaud/skyux/commit/45463533860c10829ac5f84ea1e7e33fba9f886f))
* **components/split-view:** add responsive padding around repeater in split view drawer ([#3747](https://github.com/blackbaud/skyux/issues/3747)) ([5dae5b1](https://github.com/blackbaud/skyux/commit/5dae5b130243093234509068fbe35c6dec8901b2))
* **components/theme:** update tokens from `page` to `layout`  ([#3761](https://github.com/blackbaud/skyux/issues/3761)) ([f1a7050](https://github.com/blackbaud/skyux/commit/f1a7050aed5ac401495ae5bc8d10886690f43519))
* use gradient background for selected switches in modern v2 ([#3788](https://github.com/blackbaud/skyux/issues/3788)) ([e0ac350](https://github.com/blackbaud/skyux/commit/e0ac3500cd7b643c9116fbaeaa679bc4ff39eeec))


### Bug Fixes

* **components/lookup:** search uses secondary border and background color tokens in v2 modern ([#3759](https://github.com/blackbaud/skyux/issues/3759)) ([3f498b0](https://github.com/blackbaud/skyux/commit/3f498b0d15593f2537c0e6b560267644cafe77e5))

## [12.31.0](https://github.com/blackbaud/skyux/compare/12.30.0...12.31.0) (2025-07-29)


### Features

* add container background color to default theme ([#3732](https://github.com/blackbaud/skyux/issues/3732)) ([068a39e](https://github.com/blackbaud/skyux/commit/068a39e438feed44ac723683d899371ae8fb2db9))
* **components/lists:** remove hover state from selected sort item ([#3730](https://github.com/blackbaud/skyux/issues/3730)) ([3bf120f](https://github.com/blackbaud/skyux/commit/3bf120fd0946e467bae1096d4092cbf313a46022))
* **components/theme:** allow undefined value to be passed to SkyThemeService.setThemeBrand() to clear branding ([#3760](https://github.com/blackbaud/skyux/issues/3760)) ([0046f1f](https://github.com/blackbaud/skyux/commit/0046f1fdce30542b9df1a274e07b59fdfc761a62))


### Bug Fixes

* **components/datetime:** timepicker buttons use a set size in v2 modern ([#3742](https://github.com/blackbaud/skyux/issues/3742)) ([a3c8b8a](https://github.com/blackbaud/skyux/commit/a3c8b8a5bcf49df01a6783d28041ec964b2c786e))
* **components/forms:** radio buttons do not use interactive styling when checked in v2 modern ([#3746](https://github.com/blackbaud/skyux/issues/3746)) ([5cab8cb](https://github.com/blackbaud/skyux/commit/5cab8cb6cb0edf86e6089ac3b8f651748b1a5f58))
* **components/forms:** selection box uses interactive states in v2 modern ([#3736](https://github.com/blackbaud/skyux/issues/3736)) ([3d714f1](https://github.com/blackbaud/skyux/commit/3d714f1a5f6e8fbf54356e02ab0296b4ba039f32))
* **components/theme:** components using the layout host use component tokens for link area margin ([#3740](https://github.com/blackbaud/skyux/issues/3740)) ([1b842b2](https://github.com/blackbaud/skyux/commit/1b842b25003f011584ae40a7d97e6b9edc916f78))
* **components/theme:** icon switch components are sized based on the icon size in v2 modern ([#3723](https://github.com/blackbaud/skyux/issues/3723)) ([f582eb4](https://github.com/blackbaud/skyux/commit/f582eb46dfd13482b5948fae7e755e5dd132e059))
* **components/tiles:** tile box shadows are not clipped on xs breakpoints and block layout host configurations ([#3748](https://github.com/blackbaud/skyux/issues/3748)) ([a1ff256](https://github.com/blackbaud/skyux/commit/a1ff256cb2c5842f5244a752066059b3cc8ff150))

## [12.30.0](https://github.com/blackbaud/skyux/compare/12.29.0...12.30.0) (2025-07-24)


### Features

* certain items have a dimmed background color when used within a fit or list page or tab layout ([#3701](https://github.com/blackbaud/skyux/issues/3701)) ([adb78d4](https://github.com/blackbaud/skyux/commit/adb78d4ffc558fd6b7fca2eab69d2cb3220640c5))
* **components/ag-grid:** use component tokens for cell spacing ([#3713](https://github.com/blackbaud/skyux/issues/3713)) ([3eccccf](https://github.com/blackbaud/skyux/commit/3eccccfb2daa7441bbea1fd18ce6aa56613eb8ae))
* **components/indicators:** use correct label line height ([#3710](https://github.com/blackbaud/skyux/issues/3710)) ([30df141](https://github.com/blackbaud/skyux/commit/30df14109b6e4ef11afe57f41b701987de115f4a))
* **components/layout:** tokenize card styles ([#3703](https://github.com/blackbaud/skyux/issues/3703)) ([958906a](https://github.com/blackbaud/skyux/commit/958906ad1187abf0d4e59393eee552304e7fcc80))
* **components/tabs:** add token for disabled tabs in wizard ([#3725](https://github.com/blackbaud/skyux/issues/3725)) ([3f10008](https://github.com/blackbaud/skyux/commit/3f10008755417af3070cee81db4f8a6fe2248fa3))
* **components/tabs:** tab dropdowns have interactive state styles in v2 modern ([#3721](https://github.com/blackbaud/skyux/issues/3721)) ([d3e8ed5](https://github.com/blackbaud/skyux/commit/d3e8ed53aaa11ed45d76c64c67561558fda1b68f))
* replace `font-weight` tokens with `font-style` ([#3687](https://github.com/blackbaud/skyux/issues/3687)) ([17e270a](https://github.com/blackbaud/skyux/commit/17e270a34ae927e3dd185c2344e43127a141ddca))


### Bug Fixes

* **components/angular-tree-component:** tree view uses nav color tokens in v2 modern ([#3716](https://github.com/blackbaud/skyux/issues/3716)) ([d8f4b04](https://github.com/blackbaud/skyux/commit/d8f4b042f4d3f136ba35c30fa4938b42fd42f7de))
* **components/datetime:** datepicker callendar header uses standard button styles in v2 modern ([#3707](https://github.com/blackbaud/skyux/issues/3707)) ([ae9eeee](https://github.com/blackbaud/skyux/commit/ae9eeee346ac79ba5c472c2ce34bd07cff9f4a01))
* **components/forms:** toggle switch uses active border width token in v2 modern ([#3717](https://github.com/blackbaud/skyux/issues/3717)) ([ccc1a08](https://github.com/blackbaud/skyux/commit/ccc1a08d53a965591ef2eb2ee1c6080cb9de53ba))
* **components/tabs:** dropdown tab menu uses medium left selected border in v2 modern ([#3726](https://github.com/blackbaud/skyux/issues/3726)) ([5f65c8d](https://github.com/blackbaud/skyux/commit/5f65c8df37f1de5d960d2b39453579eb114633a1))
* **components/tabs:** selected vertical tabs do not show the hover and active interactive state in v2 modern ([#3728](https://github.com/blackbaud/skyux/issues/3728)) ([5e5670b](https://github.com/blackbaud/skyux/commit/5e5670b14ca13e5c5544d31b4560857f94c42637))
* **components/tabs:** tab close buttons have border radius and no browser outline in v2 modern ([#3724](https://github.com/blackbaud/skyux/issues/3724)) ([44aa6b0](https://github.com/blackbaud/skyux/commit/44aa6b0f5b36ad3cac18fd633c4933f7efa0c676))
* **components/text-editor:** remove `background-color` to show border and change spacing token from `xl` to `m` ([#3729](https://github.com/blackbaud/skyux/issues/3729)) ([dc80955](https://github.com/blackbaud/skyux/commit/dc809551a5ab19141e32fd6d15bb9fe666002804))

## [12.29.0](https://github.com/blackbaud/skyux/compare/12.28.1...12.29.0) (2025-07-18)


### Features

* pull in latest design tokens ([#3700](https://github.com/blackbaud/skyux/issues/3700)) ([b2b11fa](https://github.com/blackbaud/skyux/commit/b2b11faa30213e8812c974cae1347b71f107cef1))
* remove `background-color` from inline buttons for all states ([#3696](https://github.com/blackbaud/skyux/issues/3696)) ([419af6b](https://github.com/blackbaud/skyux/commit/419af6bd97a3b46e3eb991b1f8b413033925c550))


### Bug Fixes

* **components/forms:** toggle has a base background color in v2 modern ([#3694](https://github.com/blackbaud/skyux/issues/3694)) ([48ad13d](https://github.com/blackbaud/skyux/commit/48ad13d00e78c9d91df3c3f5a393b9137aede808))

## [13.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.2...13.0.0-alpha.3) (2025-07-18)


### Bug Fixes

* **components/packages:** fix "noop" migration path ([#3691](https://github.com/blackbaud/skyux/issues/3691)) ([3b0ae2a](https://github.com/blackbaud/skyux/commit/3b0ae2a898ca9ab9a15740d0cbf0c05acf76753c))
* selected tabs use new text and background color tokens, disabled toggle switches use updated tokens, and typography tokens are updated in v2 modern ([#3688](https://github.com/blackbaud/skyux/issues/3688)) ([#3690](https://github.com/blackbaud/skyux/issues/3690)) ([bf04262](https://github.com/blackbaud/skyux/commit/bf042629cdcbd0617c60e7a168cc44d797fd3f82))

## [12.28.1](https://github.com/blackbaud/skyux/compare/12.28.0...12.28.1) (2025-07-17)


### Bug Fixes

* ag-grid and repeater rows use row background base color token in v2 modern ([#3684](https://github.com/blackbaud/skyux/issues/3684)) ([7145763](https://github.com/blackbaud/skyux/commit/7145763934a48c6eafe563faaba795e040de01df))
* selected tabs use new text and background color tokens, disabled  toggle switches use updated tokens, and typography tokens are updated in v2 modern ([#3688](https://github.com/blackbaud/skyux/issues/3688)) ([b6c6d42](https://github.com/blackbaud/skyux/commit/b6c6d427586f41f67cc4c1cad278afd6054e4d14))

## [13.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.1...13.0.0-alpha.2) (2025-07-17)


### Features

* **components/ag-grid:** update unchecked checkbox cell renderer color tokens ([#3667](https://github.com/blackbaud/skyux/issues/3667)) ([#3678](https://github.com/blackbaud/skyux/issues/3678)) ([230cbf8](https://github.com/blackbaud/skyux/commit/230cbf82e84cd5350ac680ee2a1bfe90fd7ae0c4))
* **components/theme:** pull in latest design tokens, allow major version only for brand version ([#3670](https://github.com/blackbaud/skyux/issues/3670)) ([#3674](https://github.com/blackbaud/skyux/issues/3674)) ([e46ca06](https://github.com/blackbaud/skyux/commit/e46ca06692bc9606978d030e66e187e447460f73))


### Bug Fixes

* ag-grid and repeater rows use row background base color token in v2 modern ([#3684](https://github.com/blackbaud/skyux/issues/3684)) ([#3686](https://github.com/blackbaud/skyux/issues/3686)) ([cb6b184](https://github.com/blackbaud/skyux/commit/cb6b1848c7b54e264c1aaf4d2e65a2764c3a9909))
* **components/packages:** update migrations path in package.json ([#3689](https://github.com/blackbaud/skyux/issues/3689)) ([f4bd962](https://github.com/blackbaud/skyux/commit/f4bd96271d66ba904e6aa6b39a351d32b3879747))
* **components/tiles:** tile tools items are center aligned ([#3677](https://github.com/blackbaud/skyux/issues/3677)) ([#3680](https://github.com/blackbaud/skyux/issues/3680)) ([89f0bf0](https://github.com/blackbaud/skyux/commit/89f0bf066099a9f406e89167d215481efe6d3bed))

## [12.28.0](https://github.com/blackbaud/skyux/compare/12.27.0...12.28.0) (2025-07-17)


### Features

* **components/ag-grid:** update unchecked checkbox cell renderer color tokens ([#3667](https://github.com/blackbaud/skyux/issues/3667)) ([913617e](https://github.com/blackbaud/skyux/commit/913617e05efcb7902bce4a1474672bb44a570cfd))


### Bug Fixes

* **components/lists:** remove hover and active state from `collapsible` items ([#3668](https://github.com/blackbaud/skyux/issues/3668)) ([b08d820](https://github.com/blackbaud/skyux/commit/b08d8205d868d2f56b73ed7245ba50aa0b8fd31e))
* **components/tiles:** tile tools items are center aligned ([#3677](https://github.com/blackbaud/skyux/issues/3677)) ([9aaec76](https://github.com/blackbaud/skyux/commit/9aaec763afa989a98d3ebc8e61d4f4798251b992))
* update border colors and remove list and fit layout horizontal space in v2 modern ([#3672](https://github.com/blackbaud/skyux/issues/3672)) ([bd591ce](https://github.com/blackbaud/skyux/commit/bd591ce411d4776aefa784996d555437412d30ae))

## [13.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/13.0.0-alpha.0...13.0.0-alpha.1) (2025-07-17)


### Features

* add input and input button elevations ([#3631](https://github.com/blackbaud/skyux/issues/3631)) ([#3634](https://github.com/blackbaud/skyux/issues/3634)) ([0702890](https://github.com/blackbaud/skyux/commit/070289080cfb9569ce48059718c07946c16447cc))
* button and dropdown elevations ([#3610](https://github.com/blackbaud/skyux/issues/3610)) ([#3618](https://github.com/blackbaud/skyux/issues/3618)) ([7256b5b](https://github.com/blackbaud/skyux/commit/7256b5b7d48c23d60316f05ed4bf2cdbc41d54cb))
* **components/icon:** upgrade icons library to version 9 ([#3635](https://github.com/blackbaud/skyux/issues/3635)) ([#3638](https://github.com/blackbaud/skyux/issues/3638)) ([300683b](https://github.com/blackbaud/skyux/commit/300683bf32be129aa4200d760961e78758a23231))
* **components/layout:** remove secondary button overrides in modern v2 toolbar ([#3643](https://github.com/blackbaud/skyux/issues/3643)) ([#3662](https://github.com/blackbaud/skyux/issues/3662)) ([3ae03fe](https://github.com/blackbaud/skyux/commit/3ae03fe7188a70ca03c384492acd1ba1e76c4e23))
* **components/packages:** create schematic to convert definition list to description list ([#3570](https://github.com/blackbaud/skyux/issues/3570)) ([39e8087](https://github.com/blackbaud/skyux/commit/39e80870fe36567580d98b2a456d5f8496e40893))
* **components/theme:** add brand registry with URL and SRI hash ([#3633](https://github.com/blackbaud/skyux/issues/3633)) ([#3649](https://github.com/blackbaud/skyux/issues/3649)) ([ccd4b80](https://github.com/blackbaud/skyux/commit/ccd4b80d2dd992774c582563e4332a10a635f17a))
* replace container tokens ([#3577](https://github.com/blackbaud/skyux/issues/3577)) ([#3583](https://github.com/blackbaud/skyux/issues/3583)) ([24f396e](https://github.com/blackbaud/skyux/commit/24f396e3c53413ae69f6d726735712fbc481fba2))
* update composite icons to use the new matte variables ([#3555](https://github.com/blackbaud/skyux/issues/3555)) ([#3576](https://github.com/blackbaud/skyux/issues/3576)) ([9a87ceb](https://github.com/blackbaud/skyux/commit/9a87ceb097d540d9cf4bfddeb3057e6318dc453b))
* update link highlight token ([#3584](https://github.com/blackbaud/skyux/issues/3584)) ([#3640](https://github.com/blackbaud/skyux/issues/3640)) ([d0c208b](https://github.com/blackbaud/skyux/commit/d0c208bdcb75223d25dacd2bd4b9afe815d4c1fb))
* use reference tokens for public API ([#3601](https://github.com/blackbaud/skyux/issues/3601)) ([#3605](https://github.com/blackbaud/skyux/issues/3605)) ([57e8797](https://github.com/blackbaud/skyux/commit/57e87975868dd414bf1d5676c81b86ed78f09796))


### Bug Fixes

* buttons in toolbars use specific elevation tokens in v2 modern ([#3664](https://github.com/blackbaud/skyux/issues/3664)) ([#3666](https://github.com/blackbaud/skyux/issues/3666)) ([369812a](https://github.com/blackbaud/skyux/commit/369812a66598fc7fd2c4d28a2321314b03e9e9b1))
* checkboxes, radios, and toggle switches use deemphasized label color when the switch is disabled in v2 modern ([#3665](https://github.com/blackbaud/skyux/issues/3665)) ([#3669](https://github.com/blackbaud/skyux/issues/3669)) ([10aec53](https://github.com/blackbaud/skyux/commit/10aec53c01d59a830a5d9628b6fbd33c84e80b72))
* **components/ag-grid:** sort icons use the small icon size ([#3597](https://github.com/blackbaud/skyux/issues/3597)) ([7750906](https://github.com/blackbaud/skyux/commit/7750906147f3f4b4b21f6f2f7abbabe58f49ad1e))
* **components/datetime:** month and year buttons in datepicker calendar use specific component tokens for padding ([#3661](https://github.com/blackbaud/skyux/issues/3661)) ([#3663](https://github.com/blackbaud/skyux/issues/3663)) ([8c565a1](https://github.com/blackbaud/skyux/commit/8c565a1c32a166a919deab0bc4adb83cb4b72aac))
* **components/flyout:** flyout header resize button uses `ew-resize` cursor ([#3644](https://github.com/blackbaud/skyux/issues/3644)) ([#3648](https://github.com/blackbaud/skyux/issues/3648)) ([c597b4c](https://github.com/blackbaud/skyux/commit/c597b4c3b53309f304f73571d7b72e5793efe364))
* **components/forms:** help inline is aligned with field group text in v2 modern ([#3608](https://github.com/blackbaud/skyux/issues/3608)) ([#3611](https://github.com/blackbaud/skyux/issues/3611)) ([014f705](https://github.com/blackbaud/skyux/commit/014f705a5210086830e902e9b61667eb672997a4))
* **components/forms:** indeterminate checkboxes use small icons in v2 modern ([#3624](https://github.com/blackbaud/skyux/issues/3624)) ([e073cc6](https://github.com/blackbaud/skyux/commit/e073cc68752fa1e1cd03655b79f5aef723afdf2c))
* **components/forms:** input box hint text and errors have left margin in v2 modern ([#3593](https://github.com/blackbaud/skyux/issues/3593)) ([#3607](https://github.com/blackbaud/skyux/issues/3607)) ([01e7390](https://github.com/blackbaud/skyux/commit/01e7390f4c0027f65f9964b3b56407b771eca312))
* **components/forms:** select inputs use updated icon in v2 modern ([#3626](https://github.com/blackbaud/skyux/issues/3626)) ([#3637](https://github.com/blackbaud/skyux/issues/3637)) ([9fb1c32](https://github.com/blackbaud/skyux/commit/9fb1c32f41ddaf7019e0e669c234c32b7554a2c8))
* **components/forms:** standalone checkboxes and radios use less hint text space in v2 modern ([#3645](https://github.com/blackbaud/skyux/issues/3645)) ([#3647](https://github.com/blackbaud/skyux/issues/3647)) ([74f5b26](https://github.com/blackbaud/skyux/commit/74f5b269c351db08d4e80501f1331178c022d73e))
* **components/help-inline:** help inline uses line icon for modern v2 ([#3596](https://github.com/blackbaud/skyux/issues/3596)) ([45c2918](https://github.com/blackbaud/skyux/commit/45c2918e662c68a55a9f7009b32b9fcd9633fb40))
* **components/lists:** remove hover and active state from `collapsible` items ([#3668](https://github.com/blackbaud/skyux/issues/3668)) ([#3676](https://github.com/blackbaud/skyux/issues/3676)) ([f78a2db](https://github.com/blackbaud/skyux/commit/f78a2db12c238beecca4fe7e766de570a8b4a338))
* **components/lists:** repeater title and checkbox are aligned in v2 when the item is selectable ([#3603](https://github.com/blackbaud/skyux/issues/3603)) ([#3614](https://github.com/blackbaud/skyux/issues/3614)) ([fb9824d](https://github.com/blackbaud/skyux/commit/fb9824d409a28eacf413759970f473a20fe89e1a))
* **components/lists:** selected sort item uses medium border width in v2 modern ([#3656](https://github.com/blackbaud/skyux/issues/3656)) ([#3660](https://github.com/blackbaud/skyux/issues/3660)) ([902ee0e](https://github.com/blackbaud/skyux/commit/902ee0e126597b707ff1cc1892903f25d43f0910))
* **components/lookup:** autocomplete results have a border radius in v2 modern ([#3559](https://github.com/blackbaud/skyux/issues/3559)) ([#3567](https://github.com/blackbaud/skyux/issues/3567)) ([18e30f3](https://github.com/blackbaud/skyux/commit/18e30f3fd205a418d8631c105df30ff2a01225bc))
* **components/lookup:** multi-select lookup does not have extra left value space in v2 modern when no tokens are present ([#3594](https://github.com/blackbaud/skyux/issues/3594)) ([#3602](https://github.com/blackbaud/skyux/issues/3602)) ([aafbd22](https://github.com/blackbaud/skyux/commit/aafbd2243ec9f3bd8294c3948b8d8bb839e8dcf5))
* **components/lookup:** search component uses deemphasized placeholder color in v2 modern ([#3646](https://github.com/blackbaud/skyux/issues/3646)) ([#3654](https://github.com/blackbaud/skyux/issues/3654)) ([32703bd](https://github.com/blackbaud/skyux/commit/32703bd32f68cf2a23f4ca06079fb068fe1da708))
* **components/modals:** fix punctuation in error messages ([#3589](https://github.com/blackbaud/skyux/issues/3589)) ([#3595](https://github.com/blackbaud/skyux/issues/3595)) ([16d80ff](https://github.com/blackbaud/skyux/commit/16d80ffefe3c16efaa81f6907a90998bccf84923))
* **components/modals:** update modal headers in v2 modern to use standard h2 font styles ([#3554](https://github.com/blackbaud/skyux/issues/3554)) ([#3574](https://github.com/blackbaud/skyux/issues/3574)) ([cb01513](https://github.com/blackbaud/skyux/commit/cb015138a3f98b6a6e51c511e91a51d03ab14e31))
* **components/packages:** remove unused schematics and rules ([#3642](https://github.com/blackbaud/skyux/issues/3642)) ([a1341a1](https://github.com/blackbaud/skyux/commit/a1341a14b28e9817cbff43238ae57fb76630fc18))
* **components/packages:** updated the `ng add` schematic to configure a workspace with a single project; workspaces with multiple projects should use the `add-skyux-to-project` schematic ([#3659](https://github.com/blackbaud/skyux/issues/3659)) ([233ded4](https://github.com/blackbaud/skyux/commit/233ded428fca3c1948896b8e97c3a7e1cdad349e))
* **components/split-view:** add background color to split view drawer and remove right border in v2 modern ([#3598](https://github.com/blackbaud/skyux/issues/3598)) ([#3599](https://github.com/blackbaud/skyux/issues/3599)) ([2f2763f](https://github.com/blackbaud/skyux/commit/2f2763fc73b5f6478cc682fdaf54408347575e21))
* **components/tabs:** tabs use new tab color tokens ([#3636](https://github.com/blackbaud/skyux/issues/3636)) ([#3639](https://github.com/blackbaud/skyux/issues/3639)) ([1085ace](https://github.com/blackbaud/skyux/commit/1085aceb49d2b44c49b0871a778d091e898f50a9))
* **components/tabs:** vertical tabs use nav border color tokens ([#3623](https://github.com/blackbaud/skyux/issues/3623)) ([#3632](https://github.com/blackbaud/skyux/issues/3632)) ([56fac32](https://github.com/blackbaud/skyux/commit/56fac323417f1721653d1106cab6f3377aec542c))
* **components/theme:** add box shadow to switch states ([#3613](https://github.com/blackbaud/skyux/issues/3613)) ([#3625](https://github.com/blackbaud/skyux/issues/3625)) ([f5cfd72](https://github.com/blackbaud/skyux/commit/f5cfd7202343d7dbfac5aa9fd4aa65e619634a38))
* **components/toast:** update toast box shadow and close button position in modern v2 ([#3553](https://github.com/blackbaud/skyux/issues/3553)) ([#3564](https://github.com/blackbaud/skyux/issues/3564)) ([4dd811a](https://github.com/blackbaud/skyux/commit/4dd811a59591df73c906a1f80a1c035a966b0481))
* selected horizontal and vertical tabs use medium border in v2 modern ([#3617](https://github.com/blackbaud/skyux/issues/3617)) ([#3627](https://github.com/blackbaud/skyux/issues/3627)) ([c85a428](https://github.com/blackbaud/skyux/commit/c85a42882d34bb332b43db7b8585314abfc1d689))
* update `google-libphonenumber` and `intl-tel-input` and fix Syrian and Kyrgyzstan flags for country and phone field components ([#3581](https://github.com/blackbaud/skyux/issues/3581)) ([6b6eb45](https://github.com/blackbaud/skyux/commit/6b6eb45c0f9ccb3aec60917b9460dd1a0f1a407e))
* update all linting dependencies ([#3585](https://github.com/blackbaud/skyux/issues/3585)) ([d7e4963](https://github.com/blackbaud/skyux/commit/d7e4963f4bc961731f8ba7a538bbb1bcf3577f1b))
* update border colors and remove list and fit layout horizontal space in v2 modern ([#3672](https://github.com/blackbaud/skyux/issues/3672)) ([#3675](https://github.com/blackbaud/skyux/issues/3675)) ([fb985eb](https://github.com/blackbaud/skyux/commit/fb985eb322cc823be40ab0e66b4e08e4fc531ccf))
* update various dependencies ([#3590](https://github.com/blackbaud/skyux/issues/3590)) ([2cda2b2](https://github.com/blackbaud/skyux/commit/2cda2b25209fb70254e4cdfbccef259b04fa9fbd))

## [12.27.0](https://github.com/blackbaud/skyux/compare/12.26.0...12.27.0) (2025-07-16)


### Features

* **components/layout:** remove secondary button overrides in modern v2 toolbar ([#3643](https://github.com/blackbaud/skyux/issues/3643)) ([0af4d54](https://github.com/blackbaud/skyux/commit/0af4d544c2400cae9e5d433c6bc1d548f61c55b8))
* **components/theme:** pull in latest design tokens, allow major version only for brand version ([#3670](https://github.com/blackbaud/skyux/issues/3670)) ([7e417a9](https://github.com/blackbaud/skyux/commit/7e417a918f080b5ea8546c83a93250fdc9911291))


### Bug Fixes

* buttons in toolbars use specific elevation tokens in v2 modern ([#3664](https://github.com/blackbaud/skyux/issues/3664)) ([275bc24](https://github.com/blackbaud/skyux/commit/275bc24ce9884249709a2a9925d878b6520fe606))
* checkboxes, radios, and toggle switches use deemphasized label color when the switch is disabled in v2 modern ([#3665](https://github.com/blackbaud/skyux/issues/3665)) ([4b37171](https://github.com/blackbaud/skyux/commit/4b3717112d004bf304f7659ec2093bf2209ce115))
* **components/datetime:** month and year buttons in datepicker calendar use specific component tokens for padding ([#3661](https://github.com/blackbaud/skyux/issues/3661)) ([c20e2ae](https://github.com/blackbaud/skyux/commit/c20e2ae7b3818671f63b8972f330a2d49a4293d0))
* **components/lists:** selected sort item uses medium border width in v2 modern ([#3656](https://github.com/blackbaud/skyux/issues/3656)) ([a29abad](https://github.com/blackbaud/skyux/commit/a29abad8cf01f71025980fd37e84567b3b76c94e))
* **components/lookup:** search component uses deemphasized placeholder color in v2 modern ([#3646](https://github.com/blackbaud/skyux/issues/3646)) ([689f082](https://github.com/blackbaud/skyux/commit/689f0825b1c2a38ae75c8236078d3f10d78baf8b))

## [12.26.0](https://github.com/blackbaud/skyux/compare/12.25.0...12.26.0) (2025-07-15)


### Features

* add input and input button elevations ([#3631](https://github.com/blackbaud/skyux/issues/3631)) ([330ed93](https://github.com/blackbaud/skyux/commit/330ed935b65a2e7be3c536acb717b84cac7f0fb6))
* **components/icon:** upgrade icons library to version 9 ([#3635](https://github.com/blackbaud/skyux/issues/3635)) ([29f69b1](https://github.com/blackbaud/skyux/commit/29f69b1b4cd710108a1b070db13e94459fe9e73c))
* **components/theme:** add brand registry with URL and SRI hash ([#3633](https://github.com/blackbaud/skyux/issues/3633)) ([58fcbc7](https://github.com/blackbaud/skyux/commit/58fcbc7754e24c77e0bcab3f5d9e18713f84003d))
* update link highlight token ([#3584](https://github.com/blackbaud/skyux/issues/3584)) ([e407636](https://github.com/blackbaud/skyux/commit/e407636085444041df809277bf51254181c0175c))


### Bug Fixes

* **components/flyout:** flyout header resize button uses `ew-resize` cursor ([#3644](https://github.com/blackbaud/skyux/issues/3644)) ([3bf51a3](https://github.com/blackbaud/skyux/commit/3bf51a36088611c8ff39c3bce4cba0e9f33e93ea))
* **components/forms:** select inputs use updated icon in v2 modern ([#3626](https://github.com/blackbaud/skyux/issues/3626)) ([a00e523](https://github.com/blackbaud/skyux/commit/a00e52345c3d3b5087dcb9291a30b827a9d08bd4))
* **components/forms:** standalone checkboxes and radios use less hint text space in v2 modern ([#3645](https://github.com/blackbaud/skyux/issues/3645)) ([59aece2](https://github.com/blackbaud/skyux/commit/59aece2f0a38875a235bc5617867811ec60fa3f0))
* **components/tabs:** tabs use new tab color tokens ([#3636](https://github.com/blackbaud/skyux/issues/3636)) ([8d88a08](https://github.com/blackbaud/skyux/commit/8d88a087c38805e3fa76028507e3bce4120800e4))
* **components/tabs:** vertical tabs use nav border color tokens ([#3623](https://github.com/blackbaud/skyux/issues/3623)) ([8e87704](https://github.com/blackbaud/skyux/commit/8e87704bf63fef2bddfa9d4f90f3ca5ae56935d0))

## [12.25.0](https://github.com/blackbaud/skyux/compare/12.24.0...12.25.0) (2025-07-10)


### Features

* **components/packages:** create schematic to convert definition list to description list ([#3570](https://github.com/blackbaud/skyux/issues/3570)) ([#3620](https://github.com/blackbaud/skyux/issues/3620)) ([82b0a83](https://github.com/blackbaud/skyux/commit/82b0a83694653f3888c135231e4e6e4b27d4659a))


### Bug Fixes

* **components/theme:** add box shadow to switch states ([#3613](https://github.com/blackbaud/skyux/issues/3613)) ([99d0f6a](https://github.com/blackbaud/skyux/commit/99d0f6a324c6980daf3d9b38a4cf3cf73819e7a8))
* selected horizontal and vertical tabs use medium border in v2 modern ([#3617](https://github.com/blackbaud/skyux/issues/3617)) ([9af48bf](https://github.com/blackbaud/skyux/commit/9af48bfc6205f77c3edc44ab3b61d8e07122d957))

## [12.24.0](https://github.com/blackbaud/skyux/compare/12.23.0...12.24.0) (2025-07-10)


### Features

* button and dropdown elevations ([#3610](https://github.com/blackbaud/skyux/issues/3610)) ([230b473](https://github.com/blackbaud/skyux/commit/230b4738e551b816a0346a9246d89af64c4243ad))
* replace container tokens ([#3577](https://github.com/blackbaud/skyux/issues/3577)) ([bdae434](https://github.com/blackbaud/skyux/commit/bdae434c7cd08dc8d07ffacfb970f5a18b77f068))
* update composite icons to use the new matte variables ([#3555](https://github.com/blackbaud/skyux/issues/3555)) ([d38771a](https://github.com/blackbaud/skyux/commit/d38771ab0d74b53b02dcb015a8d8b764d3d63baf))
* use reference tokens for public API ([#3601](https://github.com/blackbaud/skyux/issues/3601)) ([9e5ee2e](https://github.com/blackbaud/skyux/commit/9e5ee2ea6144bd6cd23d5313f075cf0171628139))


### Bug Fixes

* **components/forms:** help inline is aligned with field group text in v2 modern ([#3608](https://github.com/blackbaud/skyux/issues/3608)) ([ed0755d](https://github.com/blackbaud/skyux/commit/ed0755d52ce4d186cbfd6cc3fd695c7044107c42))
* **components/forms:** input box hint text and errors have left margin in v2 modern ([#3593](https://github.com/blackbaud/skyux/issues/3593)) ([ff41aff](https://github.com/blackbaud/skyux/commit/ff41aff056bb031db3f4845e79de0fe0e9545f1a))
* **components/lists:** repeater title and checkbox are aligned in v2 when the item is selectable ([#3603](https://github.com/blackbaud/skyux/issues/3603)) ([3a9787b](https://github.com/blackbaud/skyux/commit/3a9787bf65fc1054edbac45deef035df430c3692))
* **components/lookup:** autocomplete results have a border radius in v2 modern ([#3559](https://github.com/blackbaud/skyux/issues/3559)) ([d4660ea](https://github.com/blackbaud/skyux/commit/d4660ea7c4cb945514de6a209be0f029e7242323))
* **components/lookup:** multi-select lookup does not have extra left value space in v2 modern when no tokens are present ([#3594](https://github.com/blackbaud/skyux/issues/3594)) ([9c63dc7](https://github.com/blackbaud/skyux/commit/9c63dc768333075931171616802628dacfeb8ffc))
* **components/modals:** fix punctuation in error messages ([#3589](https://github.com/blackbaud/skyux/issues/3589)) ([824ce9a](https://github.com/blackbaud/skyux/commit/824ce9a7fcf841421d0c473d736a360b49714ffb))
* **components/modals:** update modal headers in v2 modern to use standard h2 font styles ([#3554](https://github.com/blackbaud/skyux/issues/3554)) ([444b4b9](https://github.com/blackbaud/skyux/commit/444b4b96ce14556d9f472b138f5f7a4e106927f2))
* **components/split-view:** add background color to split view drawer and remove right border in v2 modern ([#3598](https://github.com/blackbaud/skyux/issues/3598)) ([a7213b1](https://github.com/blackbaud/skyux/commit/a7213b14d896c63d67544eec422c55d571ed60f9))
* **components/toast:** update toast box shadow and close button position in modern v2 ([#3553](https://github.com/blackbaud/skyux/issues/3553)) ([aa571a6](https://github.com/blackbaud/skyux/commit/aa571a641f2f084f94eeb1bf8acdd3e45ded9581))

## [13.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/12.23.0...13.0.0-alpha.0) (2025-07-01)


### ⚠ BREAKING CHANGES

* add support for Angular 20 ([#3556](https://github.com/blackbaud/skyux/issues/3556))

### Features

* add support for Angular 20 ([#3556](https://github.com/blackbaud/skyux/issues/3556)) ([a368f3c](https://github.com/blackbaud/skyux/commit/a368f3c6da0f05452f0895263f9175c626b04e22))

## [12.23.0](https://github.com/blackbaud/skyux/compare/12.22.0...12.23.0) (2025-06-30)


### Features

* **components/ag-grid:** use header checkbox for row selector column with multi select enabled ([#3550](https://github.com/blackbaud/skyux/issues/3550)) ([9e982a9](https://github.com/blackbaud/skyux/commit/9e982a9aa8c74e160580ff4fd1db68dd424b5962))
* update tokens ([#3557](https://github.com/blackbaud/skyux/issues/3557)) ([326f4f5](https://github.com/blackbaud/skyux/commit/326f4f548c8833cdb52af4809c71483ed847d66a))
* update tokens package ([#3544](https://github.com/blackbaud/skyux/issues/3544)) ([0cc3cce](https://github.com/blackbaud/skyux/commit/0cc3cce62bb3601be7be1d1b2776a76cb8b490c7))


### Bug Fixes

* **components/ag-grid:** add validator event handlers to the grid cell element ([#3541](https://github.com/blackbaud/skyux/issues/3541)) ([b19dc76](https://github.com/blackbaud/skyux/commit/b19dc7668665d81bc023b927dfc8812e6fb08ace))
* **components/indicators:** update `iconsize` to `xl` for alerts ([#3528](https://github.com/blackbaud/skyux/issues/3528)) ([9123196](https://github.com/blackbaud/skyux/commit/912319641979594f1a6005e6d626177d309ff0f4))
* **components/theme:** update selected style for icon radio and checkboxes ([#3551](https://github.com/blackbaud/skyux/issues/3551)) ([a0d56c5](https://github.com/blackbaud/skyux/commit/a0d56c509bdb7bd99a214ef6399d125dfa3c5fc5))
* **components/tiles:** use token for tile background color ([#3548](https://github.com/blackbaud/skyux/issues/3548)) ([a54e375](https://github.com/blackbaud/skyux/commit/a54e375ef1159f38f01c40905774be03582689a4))
* dropdown menus and autocomplete result containers use medium border radius in v2 modern ([#3543](https://github.com/blackbaud/skyux/issues/3543)) ([62407e7](https://github.com/blackbaud/skyux/commit/62407e7115464719dbc1ce073fa2167cfcef8016))
* update input labels to use default color instead of deemphasized color ([#3546](https://github.com/blackbaud/skyux/issues/3546)) ([32d9291](https://github.com/blackbaud/skyux/commit/32d9291d632e7adff278b8a07627b7c2ebc7fa65))

## [12.22.0](https://github.com/blackbaud/skyux/compare/12.21.0...12.22.0) (2025-06-25)


### Features

* **components/forms:** file attachment and file drop `dragover` accept and reject states tokenization update ([#3517](https://github.com/blackbaud/skyux/issues/3517)) ([38c913c](https://github.com/blackbaud/skyux/commit/38c913cc5827f453aaa96a1df2fca5fb05e6689d))
* **components/theme:** add serialization methods to theme ([#3536](https://github.com/blackbaud/skyux/issues/3536)) ([128f0c4](https://github.com/blackbaud/skyux/commit/128f0c4c6c2acc12ee630531347724bbffb14506))
* update v2 design tokens ([#3537](https://github.com/blackbaud/skyux/issues/3537)) ([d907d69](https://github.com/blackbaud/skyux/commit/d907d69fd416d5ab25a3b61fd5f907a0724b2009))


### Bug Fixes

* remove node_modules prefix from SCSS imports ([#3532](https://github.com/blackbaud/skyux/issues/3532)) ([2ea5c23](https://github.com/blackbaud/skyux/commit/2ea5c232df730c6b656fc6ea144bb30e56167547))

## [12.21.0](https://github.com/blackbaud/skyux/compare/12.20.0...12.21.0) (2025-06-23)


### Features

* **components/icon:** update icons package ([#3522](https://github.com/blackbaud/skyux/issues/3522)) ([4769a83](https://github.com/blackbaud/skyux/commit/4769a839367cfb926d4d59a1bf2d6e6556690689))


### Bug Fixes

* **components/split-view:** correct workspace background token in modern v2 ([#3526](https://github.com/blackbaud/skyux/issues/3526)) ([5e04d46](https://github.com/blackbaud/skyux/commit/5e04d46f4afa78161fe723ba4f2351c3e1cc4cec))
* **components/theme:** missing line height token in modern v2 ([#3524](https://github.com/blackbaud/skyux/issues/3524)) ([211a8dc](https://github.com/blackbaud/skyux/commit/211a8dc333cb1ca8d8f163dc46592eb3399e9de0))

## [12.20.0](https://github.com/blackbaud/skyux/compare/12.19.1...12.20.0) (2025-06-18)


### Features

* add experimental `skyux-stylelint` package ([#3521](https://github.com/blackbaud/skyux/issues/3521)) ([9b60413](https://github.com/blackbaud/skyux/commit/9b60413bc323164472f5171c809f4c997ae66f4f))
* create experimental `stylelint-config-skyux` package and relevant schematics ([#3525](https://github.com/blackbaud/skyux/issues/3525)) ([fb4f9cd](https://github.com/blackbaud/skyux/commit/fb4f9cdbce014ef6d51b012e0afdc170d828fe47))
* updated selected item styles for checkbox, radio, filter, search ([#3509](https://github.com/blackbaud/skyux/issues/3509)) ([792a7b1](https://github.com/blackbaud/skyux/commit/792a7b1d8c210bdeb81dd4a3aef90d3167de5efd))


### Bug Fixes

* **components/modals:** tweak styleType description ([#3523](https://github.com/blackbaud/skyux/issues/3523)) ([fc16d25](https://github.com/blackbaud/skyux/commit/fc16d25a5906e518219494ed930aa46c087e4eef))
* **components/theme:** tokenize font-family for all of BB theme ([#3512](https://github.com/blackbaud/skyux/issues/3512)) ([a0b2cc2](https://github.com/blackbaud/skyux/commit/a0b2cc21d69f0847e101c2f456aa792cb8331024))

## [12.19.1](https://github.com/blackbaud/skyux/compare/12.19.0...12.19.1) (2025-06-13)


### Bug Fixes

* **components/tabs:** permalink handling should not override other query parameters ([#3514](https://github.com/blackbaud/skyux/issues/3514)) ([051f544](https://github.com/blackbaud/skyux/commit/051f544f2cca03b500f1adb415737dfeaf684bed))

## [12.19.0](https://github.com/blackbaud/skyux/compare/12.18.0...12.19.0) (2025-06-12)


### Features

* **components/theme:** added separate methods for setting theme options ([#3510](https://github.com/blackbaud/skyux/issues/3510)) ([bac7b66](https://github.com/blackbaud/skyux/commit/bac7b66fd1dbdd0f2f64bed92fc9eac4990dd241))


### Bug Fixes

* **components/lookup:** country field input contents are selected automatically on focus ([#3511](https://github.com/blackbaud/skyux/issues/3511)) ([7a43b79](https://github.com/blackbaud/skyux/commit/7a43b797eeb98afd68ded11ee2bcb423829d5260))
* **components/lookup:** stop magnifying glass from showing in country field when focused ([#3507](https://github.com/blackbaud/skyux/issues/3507)) ([17e8ab6](https://github.com/blackbaud/skyux/commit/17e8ab6497bd844eb1967f39b0c4ab1fbd6c6dbc))

## [12.18.0](https://github.com/blackbaud/skyux/compare/12.17.0...12.18.0) (2025-06-09)


### Features

* **components/action-bars:** add summary action bar code example with error ([#3495](https://github.com/blackbaud/skyux/issues/3495)) ([546160d](https://github.com/blackbaud/skyux/commit/546160d07e5fb0c81d62a7aeaac673eaa998475c))
* **components/theme:** update category color tokens ([#3503](https://github.com/blackbaud/skyux/issues/3503)) ([89626aa](https://github.com/blackbaud/skyux/commit/89626aa7c4bbe4f6cf8dbd61902cea16c49200f5))

## [12.17.0](https://github.com/blackbaud/skyux/compare/12.16.0...12.17.0) (2025-06-06)


### Features

* **components/tabs:** update tab button element styles to component specific tokens ([#3500](https://github.com/blackbaud/skyux/issues/3500)) ([6e9d822](https://github.com/blackbaud/skyux/commit/6e9d8223dc558d539ee4e9b74212eb6846fa21a3))


### Bug Fixes

* **components/core:** remove redundant viewkeeper clip-path rule ([#3502](https://github.com/blackbaud/skyux/issues/3502)) ([a29a7ed](https://github.com/blackbaud/skyux/commit/a29a7ed59aa6544e81d0f41604471e71185e2c01))
* **components/forms:** use correct icon for powerpoint and doc file previews ([#3498](https://github.com/blackbaud/skyux/issues/3498)) ([7c18bad](https://github.com/blackbaud/skyux/commit/7c18bad271c39b730b3b38a23bc4c99162169ea6))
* **components/icon:** support xxxl icon size in icon harness ([#3499](https://github.com/blackbaud/skyux/issues/3499)) ([02209ed](https://github.com/blackbaud/skyux/commit/02209ed1896d474b5b8e76671111cebbc9b1e7b5))
* **components/layout:** console log recommended property in box-header ([#3496](https://github.com/blackbaud/skyux/issues/3496)) ([7073446](https://github.com/blackbaud/skyux/commit/7073446790436cc7e43de4e28776fb4f6192881f))

## [12.16.0](https://github.com/blackbaud/skyux/compare/12.15.0...12.16.0) (2025-06-04)


### Features

* **components/action-bars:** add support for `formError` input in summary action bar ([#3466](https://github.com/blackbaud/skyux/issues/3466)) ([f0750a2](https://github.com/blackbaud/skyux/commit/f0750a233845e95f321d940b4fd977d9d08b2134))


### Bug Fixes

* **components/ag-grid:** row delete overlay should not be clipped ([#3493](https://github.com/blackbaud/skyux/issues/3493)) ([9b020f8](https://github.com/blackbaud/skyux/commit/9b020f822814c87bcdc0505b29cec63fa42df4a9))
* contiguous viewkeeper elements should have one combined shadow ([#3485](https://github.com/blackbaud/skyux/issues/3485)) ([ee61d7c](https://github.com/blackbaud/skyux/commit/ee61d7cc93b7e779dae72155db634735a6b5267c))
* remove separator dark border styles ([#3492](https://github.com/blackbaud/skyux/issues/3492)) ([6fb7bfb](https://github.com/blackbaud/skyux/commit/6fb7bfbb592981d8628f447c3e44556445b08b28))

## [12.15.0](https://github.com/blackbaud/skyux/compare/12.14.3...12.15.0) (2025-05-30)


### Features

* **components/ag-grid:** tokenize data grid styles ([#3452](https://github.com/blackbaud/skyux/issues/3452)) ([11603d6](https://github.com/blackbaud/skyux/commit/11603d696041b4664fcb657e0fab3be0af7035b7))


### Bug Fixes

* **components/forms:** field group component stacked input uses correct class ([#3482](https://github.com/blackbaud/skyux/issues/3482)) ([5d34dcb](https://github.com/blackbaud/skyux/commit/5d34dcb3d5ab680e279b9858e1e53e20afd1afd7))
* **components/forms:** update switch border color styles ([#3484](https://github.com/blackbaud/skyux/issues/3484)) ([bbeda94](https://github.com/blackbaud/skyux/commit/bbeda94bbd68bd5ef352f6537b6f88ed50ff4d93))
* **components/packages:** add `"sideEffects": true` to support `@skyux/packages/polyfills` ([#3488](https://github.com/blackbaud/skyux/issues/3488)) ([5afbf9a](https://github.com/blackbaud/skyux/commit/5afbf9afda542d6dc5cc4d72d8e8ba521ac52d16))
* **components/theme:** remove data label font tokens ([#3486](https://github.com/blackbaud/skyux/issues/3486)) ([a380d22](https://github.com/blackbaud/skyux/commit/a380d226c8836202b913b6b1d727bb4350f12f20))

## [12.14.3](https://github.com/blackbaud/skyux/compare/12.14.2...12.14.3) (2025-05-27)


### Bug Fixes

* **components/ag-grid:** lookup cell editor search button should open selection modal for async lookup ([#3480](https://github.com/blackbaud/skyux/issues/3480)) ([8aa50f3](https://github.com/blackbaud/skyux/commit/8aa50f3222a09f202fc5a7451eec04afe4fa16ad))
* **sdk/skyux-eslint:** remove unused peer dependencies ([#3479](https://github.com/blackbaud/skyux/issues/3479)) ([a53f00d](https://github.com/blackbaud/skyux/commit/a53f00d3beda597ae3c8bb26e3f557b8d8b7c06f))
* set `sideEffects` to `false` in libraries package.json ([#3475](https://github.com/blackbaud/skyux/issues/3475)) ([4f3f4cc](https://github.com/blackbaud/skyux/commit/4f3f4cc8cb5b360f9f4eb698bffed60c858ebefb))

## [12.14.2](https://github.com/blackbaud/skyux/compare/12.14.1...12.14.2) (2025-05-23)


### Bug Fixes

* **components/i18n:** generate assets for library resources in the same directory as the entry point ([#3468](https://github.com/blackbaud/skyux/issues/3468)) ([3935e99](https://github.com/blackbaud/skyux/commit/3935e99a9855918e98e6df89ade85d7e855a6491))
* **sdk/eslint-schematics:** remove ESLint dependencies from `ng-update` package group ([#3474](https://github.com/blackbaud/skyux/issues/3474)) ([db6b212](https://github.com/blackbaud/skyux/commit/db6b212a51bb2c205ef721221117f6c2821b2976))

## [12.14.1](https://github.com/blackbaud/skyux/compare/12.14.0...12.14.1) (2025-05-22)


### Bug Fixes

* **components/ag-grid:** lookup cell editor search button should open selection modal ([#3470](https://github.com/blackbaud/skyux/issues/3470)) ([82efc32](https://github.com/blackbaud/skyux/commit/82efc32d9d6f4a26c69c8839dad502fd9b41282a))
* **components/theme:** fix improper custom property definition for tab background color ([#3471](https://github.com/blackbaud/skyux/issues/3471)) ([afea37b](https://github.com/blackbaud/skyux/commit/afea37bae00566a0c7f82f9605bdf29a5bb57ffb))
* **sdk/skyux-eslint:** remove `.sky-form-control` classname from inputs when fixing `prefer-label-text` rule ([#3463](https://github.com/blackbaud/skyux/issues/3463)) ([960b41e](https://github.com/blackbaud/skyux/commit/960b41e1a59a6519c5074414ea97484294170741))

## [12.14.0](https://github.com/blackbaud/skyux/compare/12.13.2...12.14.0) (2025-05-21)


### Features

* **components/theme:** update `@skyux/icons` to 8.0.0 ([#3465](https://github.com/blackbaud/skyux/issues/3465)) ([73128fd](https://github.com/blackbaud/skyux/commit/73128fd1ac4f959629340fb06c30a3706b7307a9))


### Bug Fixes

* **components/lookup:** adjust item tracking in template ([#3464](https://github.com/blackbaud/skyux/issues/3464)) ([3d5e85a](https://github.com/blackbaud/skyux/commit/3d5e85a442bdd3ae397f443804651acd1686c4d5))
* remove focus elevation from modern v2 styles ([#3453](https://github.com/blackbaud/skyux/issues/3453)) ([08085ca](https://github.com/blackbaud/skyux/commit/08085cae2a116eed9863f8276064fd1469ba1932))

## [12.13.2](https://github.com/blackbaud/skyux/compare/12.13.1...12.13.2) (2025-05-19)


### Bug Fixes

* **sdk/skyux-eslint:** apply `no-sky-selectors` rule to plugin ([#3460](https://github.com/blackbaud/skyux/issues/3460)) ([cd5184a](https://github.com/blackbaud/skyux/commit/cd5184ad78de320b908b833805684f72dce3cee3))

## [12.13.1](https://github.com/blackbaud/skyux/compare/12.13.0...12.13.1) (2025-05-19)


### Bug Fixes

* **components/colorpicker:** checkered background properly displays on non-transparent parent backgrounds ([#3456](https://github.com/blackbaud/skyux/issues/3456)) ([c84abcb](https://github.com/blackbaud/skyux/commit/c84abcbe3193e6eb0523b4d0e08b508cafc437cb))
* **sdk/skyux-eslint:** add `no-sky-selectors` rule ([#3458](https://github.com/blackbaud/skyux/issues/3458)) ([15e009b](https://github.com/blackbaud/skyux/commit/15e009b9ce50d2148ab61c161904921b14019a0e))

## [12.13.0](https://github.com/blackbaud/skyux/compare/12.12.1...12.13.0) (2025-05-15)


### Features

* **components/docs-tools:** add showcase highlight component ([#3454](https://github.com/blackbaud/skyux/issues/3454)) ([ed1a5f6](https://github.com/blackbaud/skyux/commit/ed1a5f6e079c4edaae09f522779d4b81044c9f7c))
* **components/navbar:** tokenize navbar styles ([#3447](https://github.com/blackbaud/skyux/issues/3447)) ([01ffd32](https://github.com/blackbaud/skyux/commit/01ffd326ad448c6260e55c9d136f64e3c29f6b45))
* **components/progress-indicator:** tokenize passive and waterfall progress indicator styles ([#3451](https://github.com/blackbaud/skyux/issues/3451)) ([57e06be](https://github.com/blackbaud/skyux/commit/57e06bea6846c986cc96d3533dbfe43a9a0eb2a7))


### Bug Fixes

* **components/docs-tools:** add `provideRouter` in `main.ts` ([#3449](https://github.com/blackbaud/skyux/issues/3449)) ([31d2a2c](https://github.com/blackbaud/skyux/commit/31d2a2c991030f19de3e4da3c1ad98be062a6a7e))
* **components/lookup:** search component automatically focuses on expanding in mobile view ([#3450](https://github.com/blackbaud/skyux/issues/3450)) ([f67be52](https://github.com/blackbaud/skyux/commit/f67be529824f818ecabab43f96d9b5a98da98921))
* **sdk/eslint-config-skyux:** add missing rules from legacy "recommended" config ([#3455](https://github.com/blackbaud/skyux/issues/3455)) ([ae3b837](https://github.com/blackbaud/skyux/commit/ae3b837f6c57b3c0776aa89ac08e5687d2061bb7))

## [12.12.1](https://github.com/blackbaud/skyux/compare/12.12.0...12.12.1) (2025-05-09)


### Bug Fixes

* **sdk/eslint-schematics:** do not modify tsconfig.json when adding `eslint-config-skyux` to a project ([#3445](https://github.com/blackbaud/skyux/issues/3445)) ([f7198a7](https://github.com/blackbaud/skyux/commit/f7198a7c06751d4d7727b10d79fd6c996ad3b07d))

## [12.12.0](https://github.com/blackbaud/skyux/compare/12.11.3...12.12.0) (2025-05-08)


### Features

* **components/lists:** tokenize repeater styles ([#3441](https://github.com/blackbaud/skyux/issues/3441)) ([7a202ae](https://github.com/blackbaud/skyux/commit/7a202ae927fffeadb0642ab46f3fc146859cb23b))
* create `eslint-config-skyux` library to replace `skyux-eslint` "strict" config ([#3440](https://github.com/blackbaud/skyux/issues/3440)) ([15f3ab1](https://github.com/blackbaud/skyux/commit/15f3ab149b7044ba7d2bc56bb6f0124f39b27de5))


### Bug Fixes

* **components/toast:** harness works with autoclose toasts ([#3442](https://github.com/blackbaud/skyux/issues/3442)) ([3da5454](https://github.com/blackbaud/skyux/commit/3da54543de94f2d9885fe2b92adcb71ac1d490f3))

## [12.11.3](https://github.com/blackbaud/skyux/compare/12.11.2...12.11.3) (2025-05-06)


### Bug Fixes

* add explicit harness predicate return type ([#3437](https://github.com/blackbaud/skyux/issues/3437)) ([38cf583](https://github.com/blackbaud/skyux/commit/38cf5837161942a5d9e04fe561c49223749a0362))

## [12.11.2](https://github.com/blackbaud/skyux/compare/12.11.1...12.11.2) (2025-05-05)


### Bug Fixes

* **sdk/eslint-schematics:** only set `strictNullChecks` if `strict` unset ([#3435](https://github.com/blackbaud/skyux/issues/3435)) ([7147c89](https://github.com/blackbaud/skyux/commit/7147c8920d1e91860ceaa656f54826b49a26f521))

## [12.11.1](https://github.com/blackbaud/skyux/compare/12.11.0...12.11.1) (2025-05-02)


### Bug Fixes

* **components/tiles:** validate tile config when loading dashboard from ui-config ([#3432](https://github.com/blackbaud/skyux/issues/3432)) ([e80adac](https://github.com/blackbaud/skyux/commit/e80adacf8c05126a782d5c4ee56297565a640286))

## [12.11.0](https://github.com/blackbaud/skyux/compare/12.10.0...12.11.0) (2025-05-02)


### Features

* **components/forms:** add selection box harnesses ([#3421](https://github.com/blackbaud/skyux/issues/3421)) ([6f51d5e](https://github.com/blackbaud/skyux/commit/6f51d5ebeea810e1518e75cd78277cf38518cfd7))
* **sdk/skyux-eslint:** create `strict-type-checked` ruleset ([#3426](https://github.com/blackbaud/skyux/issues/3426)) ([ffd16bf](https://github.com/blackbaud/skyux/commit/ffd16bfd7c0e63aa37188d96e954db7f83bfd768))
* update `@skyux/icons` to 7.23.1 ([#3427](https://github.com/blackbaud/skyux/issues/3427)) ([a51a1f2](https://github.com/blackbaud/skyux/commit/a51a1f2656b723be1d842d5024679c91448a93b2))


### Bug Fixes

* **components/ag-grid:** cell focus handling should not affect row dragging ([#3431](https://github.com/blackbaud/skyux/issues/3431)) ([6b95bfc](https://github.com/blackbaud/skyux/commit/6b95bfc0b10d68aeac8f65ff018ae12cf44f1f2b))
* **components/ag-grid:** include `styleNonce` option when using CSP headers ([#3393](https://github.com/blackbaud/skyux/issues/3393)) ([3e8fab1](https://github.com/blackbaud/skyux/commit/3e8fab1e2bfd944b4105c25f4cdc508b0ed5d37e))
* **components/theme:** correct block button line height in modern theme ([#3430](https://github.com/blackbaud/skyux/issues/3430)) ([68f3ae8](https://github.com/blackbaud/skyux/commit/68f3ae885d0f9be57c2812705a56d0df2320f845))

## [12.10.0](https://github.com/blackbaud/skyux/compare/12.9.0...12.10.0) (2025-05-01)


### Features

* **components/indicators:** tokenize illustration component ([#3419](https://github.com/blackbaud/skyux/issues/3419)) ([9de0793](https://github.com/blackbaud/skyux/commit/9de07931498227048b85a9976b0abceecf8df5a4))
* **components/inline-form:** add inline form harnesses ([#3410](https://github.com/blackbaud/skyux/issues/3410)) ([dbff49b](https://github.com/blackbaud/skyux/commit/dbff49b724d18fda37fa645370371901a0baf209))
* **components/layout:** add inline delete harness ([#3420](https://github.com/blackbaud/skyux/issues/3420)) ([b93fb77](https://github.com/blackbaud/skyux/commit/b93fb7737e680a7af13881f99ef075e24245aef8))
* **components/layout:** tokenize action button styles ([#3415](https://github.com/blackbaud/skyux/issues/3415)) ([3877988](https://github.com/blackbaud/skyux/commit/3877988133dc4a66bcdd55b0646945e6f3039ad7))
* **components/lists:** tokenize infinite scroll styles ([#3407](https://github.com/blackbaud/skyux/issues/3407)) ([aa904cb](https://github.com/blackbaud/skyux/commit/aa904cbd62650aac8d0702b49a301a898c432996))
* **components/lookup:** added input box support and code examples to autocomplete ([#3422](https://github.com/blackbaud/skyux/issues/3422)) ([c5c4fa2](https://github.com/blackbaud/skyux/commit/c5c4fa20f9dbc19d2030558544690d7374471e57))
* **components/tabs:** add sectioned form harnesses ([#3403](https://github.com/blackbaud/skyux/issues/3403)) ([3eacb6d](https://github.com/blackbaud/skyux/commit/3eacb6d7d5fe89a520e6b2d0edf105c71488c6e3))


### Bug Fixes

* address `track by identity` console warnings ([#3423](https://github.com/blackbaud/skyux/issues/3423)) ([502aade](https://github.com/blackbaud/skyux/commit/502aade1aa17406284f6452ad8c9491f4506d428))
* **components/ag-grid:** do not use text cursor for the entire grid ([#3418](https://github.com/blackbaud/skyux/issues/3418)) ([aa5d4d3](https://github.com/blackbaud/skyux/commit/aa5d4d34fb8209bd18e8c76c643655500d080aaf))
* **components/docs-tools:** show `?` indicator only for optional interface properties ([#3424](https://github.com/blackbaud/skyux/issues/3424)) ([c52e9cd](https://github.com/blackbaud/skyux/commit/c52e9cd3376c1a83ea3cefd9214e37edeeaeb101))
* **components/tiles:** validate tile config when loading dashboard ([#3414](https://github.com/blackbaud/skyux/issues/3414)) ([986879c](https://github.com/blackbaud/skyux/commit/986879c9de448e9e884cc2bc93ce37e131ad036f))

## [12.9.0](https://github.com/blackbaud/skyux/compare/12.8.0...12.9.0) (2025-04-28)


### Features

* **components/angular-tree-component:** tokenize tree view styles ([#3399](https://github.com/blackbaud/skyux/issues/3399)) ([6825d89](https://github.com/blackbaud/skyux/commit/6825d89dd3f202f9c7a5da2542f3ac6f89dddfce))
* **sdk/prettier-schematics:** add ability to sort import statements ([#3411](https://github.com/blackbaud/skyux/issues/3411)) ([65f2a98](https://github.com/blackbaud/skyux/commit/65f2a982a494713d2d210c79d7f265356abea617))


### Bug Fixes

* **components/code-examples:** add `@skyux/ag-grid` styles to code examples ([#3406](https://github.com/blackbaud/skyux/issues/3406)) ([6e7e575](https://github.com/blackbaud/skyux/commit/6e7e5752c88de6be4795565b5a1f4e56a04d0676))
* **components/layout:** update deprecation guidance for page summary component ([#3400](https://github.com/blackbaud/skyux/issues/3400)) ([5cabaa9](https://github.com/blackbaud/skyux/commit/5cabaa96dea0c1d54d69ec2fde96effa1e106f4a))
* **sdk/eslint-schematics:** add support for ESM config files ([#3405](https://github.com/blackbaud/skyux/issues/3405)) ([8ffb498](https://github.com/blackbaud/skyux/commit/8ffb498cc5d982afdecc0d01ad2584bfd41b1a90))
* **sdk/eslint-schematics:** make `ng-add` schematic idempotent ([#3402](https://github.com/blackbaud/skyux/issues/3402)) ([7c51235](https://github.com/blackbaud/skyux/commit/7c5123536d3df0474c4208fae40473e289f35f99))
* **sdk/prettier-schematics:** add support for `eslint-config-prettier@^10.1.2` and ESM config files ([#3404](https://github.com/blackbaud/skyux/issues/3404)) ([71a38f3](https://github.com/blackbaud/skyux/commit/71a38f37e90e1748cfafc6c1aac5a22086fcdf2a))
* **sdk/skyux-eslint:** disable `@angular-eslint/prefer-standalone` ESLint rule ([#3412](https://github.com/blackbaud/skyux/issues/3412)) ([03cb15d](https://github.com/blackbaud/skyux/commit/03cb15db33b4090c258a89dc94ba0cba59111a79))

## [12.8.0](https://github.com/blackbaud/skyux/compare/12.7.0...12.8.0) (2025-04-24)


### Features

* **components/forms:** tokenize selection box styles ([#3389](https://github.com/blackbaud/skyux/issues/3389)) ([2c95fbd](https://github.com/blackbaud/skyux/commit/2c95fbde3ac49cf96150500a19ce90617b50b5ff))
* **sdk/skyux-eslint:** create `@skyux-sdk/eslint-schematics` library ([#3395](https://github.com/blackbaud/skyux/issues/3395)) ([2bd9023](https://github.com/blackbaud/skyux/commit/2bd902336efddde2ae826d2f634ca77158fa4cfc))


### Bug Fixes

* **components/indicators:** block-level wait should not overlap other elements ([#3339](https://github.com/blackbaud/skyux/issues/3339)) ([#3397](https://github.com/blackbaud/skyux/issues/3397)) ([4d172c8](https://github.com/blackbaud/skyux/commit/4d172c880441fdb97a19cd1017cb204488234989))
* **sdk/prettier-schematics:** add support for workspaces with library projects using ESLint flat config ([#3398](https://github.com/blackbaud/skyux/issues/3398)) ([9a8f375](https://github.com/blackbaud/skyux/commit/9a8f375eb4afc52c4106e2ddfd2701eb93b76549))

## [12.7.0](https://github.com/blackbaud/skyux/compare/12.6.0...12.7.0) (2025-04-23)


### Features

* **components/lookup:** tokenize selection modal styles ([#3392](https://github.com/blackbaud/skyux/issues/3392)) ([79a3ea4](https://github.com/blackbaud/skyux/commit/79a3ea48871a96d97201f4bb862185c455d264bf))
* **components/modals:** tokenize confirm modal styles ([#3387](https://github.com/blackbaud/skyux/issues/3387)) ([8eeefb7](https://github.com/blackbaud/skyux/commit/8eeefb718ef6ce29651f1999933450e902c60a09))
* **components/tabs:** add wizard test harness ([#3388](https://github.com/blackbaud/skyux/issues/3388)) ([9248226](https://github.com/blackbaud/skyux/commit/92482261534c62aafbe8d821cad6f29c9c765c47))


### Bug Fixes

* **components/ag-grid:** row delete overlay should not require overflow style rule ([#3391](https://github.com/blackbaud/skyux/issues/3391)) ([7da3361](https://github.com/blackbaud/skyux/commit/7da3361d0059479bc381fede9fccc25c6519a938))

## [12.6.0](https://github.com/blackbaud/skyux/compare/12.5.0...12.6.0) (2025-04-22)


### Features

* **components/layout:** add text expand repeater harness ([#3372](https://github.com/blackbaud/skyux/issues/3372)) ([b98eff4](https://github.com/blackbaud/skyux/commit/b98eff407b55de0dc9a9a538bda463c968c613c0))
* **components/layout:** tokenize back to top styles ([#3385](https://github.com/blackbaud/skyux/issues/3385)) ([654ab74](https://github.com/blackbaud/skyux/commit/654ab743f5832d7a5f788bd0ad738403c472b03f))
* **components/modals:** tokenize modal styles ([#3363](https://github.com/blackbaud/skyux/issues/3363)) ([37c9d85](https://github.com/blackbaud/skyux/commit/37c9d851ce078eb4fe44687eca193ad04a0052ea))
* **components/navbar:** add navbar test harness ([#3382](https://github.com/blackbaud/skyux/issues/3382)) ([f565a33](https://github.com/blackbaud/skyux/commit/f565a33be190cc08c8c0bd76f98e1af1ed88e2aa))
* **components/theme:** add block button styles ([#3384](https://github.com/blackbaud/skyux/issues/3384)) ([f792e4b](https://github.com/blackbaud/skyux/commit/f792e4b3c85c3d3125048b7f276684552b16db52))


### Bug Fixes

* **components/ag-grid:** row delete directive should not block async tests ([#3383](https://github.com/blackbaud/skyux/issues/3383)) ([52cfd99](https://github.com/blackbaud/skyux/commit/52cfd9952fed3c9d386dde5a98b528563213ff6e))
* **sdk/skyux-eslint:** ignore `sky-page` for `no-deprecated-directives` rule ([#3386](https://github.com/blackbaud/skyux/issues/3386)) ([965c379](https://github.com/blackbaud/skyux/commit/965c379be131bec0d01d4204a2f839ae69811a18))

## [12.5.0](https://github.com/blackbaud/skyux/compare/12.4.0...12.5.0) (2025-04-18)


### Features

* **components/forms:** add method to `SkyFormErrorHarness` to get error text ([#2992](https://github.com/blackbaud/skyux/issues/2992)) ([#2994](https://github.com/blackbaud/skyux/issues/2994)) ([#3380](https://github.com/blackbaud/skyux/issues/3380)) ([ee9d8f5](https://github.com/blackbaud/skyux/commit/ee9d8f50fb80fbb5d2bb119eb7e920204426c7e5))


### Bug Fixes

* **components/code-examples:** improve input box code examples ([#3378](https://github.com/blackbaud/skyux/issues/3378)) ([f5bf3c6](https://github.com/blackbaud/skyux/commit/f5bf3c6239ef5e9a5ad45906f1059e5b265f2c78))
* **sdk/skyux-eslint:** add support for `@angular/compiler@19.2.7` and rename AST nodes for rules ([#3377](https://github.com/blackbaud/skyux/issues/3377)) ([f076876](https://github.com/blackbaud/skyux/commit/f076876e1a26643563d0f856d54b01e02076419d))

## [12.4.0](https://github.com/blackbaud/skyux/compare/12.3.0...12.4.0) (2025-04-17)


### Features

* **components/action-bars:** add summary action bar harness ([#3367](https://github.com/blackbaud/skyux/issues/3367)) ([0c7f1a2](https://github.com/blackbaud/skyux/commit/0c7f1a299cbd41777c5201d5c74ab28c2ed7edec))


### Bug Fixes

* add missing harness classes to documentation schema ([#3370](https://github.com/blackbaud/skyux/issues/3370)) ([f1f2ebe](https://github.com/blackbaud/skyux/commit/f1f2ebe22d2ae38dcd2bba42cf3f4683ce40a8e0))
* **components/config:** brand config object takes in name and version directly ([#3376](https://github.com/blackbaud/skyux/issues/3376)) ([c6ddfd3](https://github.com/blackbaud/skyux/commit/c6ddfd3c4618e26b97dc74f1d627694785a39ac6))
* **components/datetime:** enable resetting fuzzy datepickers initialized with `undefined` after a value change ([#3373](https://github.com/blackbaud/skyux/issues/3373)) ([e1bb418](https://github.com/blackbaud/skyux/commit/e1bb41867a51ae98bba28b1287e968d4de0d43ba))
* correct errors in test file manifests ([#3374](https://github.com/blackbaud/skyux/issues/3374)) ([99faaf4](https://github.com/blackbaud/skyux/commit/99faaf41ab818eaa13e1cf1787a02bc17d4a5f4d))
* **sdk/skyux-eslint:** export plugins to public API ([#3375](https://github.com/blackbaud/skyux/issues/3375)) ([33f88bd](https://github.com/blackbaud/skyux/commit/33f88bd94d54bcd69bc4911b9c59e5f674188c9a))

## [12.3.0](https://github.com/blackbaud/skyux/compare/12.2.0...12.3.0) (2025-04-14)


### Features

* **components/datetime:** add timepicker harnesses ([#3361](https://github.com/blackbaud/skyux/issues/3361)) ([048d916](https://github.com/blackbaud/skyux/commit/048d916176d900a99cd396605a99746bf44387fd))
* **components/forms:** add toggle switch harness ([#3366](https://github.com/blackbaud/skyux/issues/3366)) ([dad30a7](https://github.com/blackbaud/skyux/commit/dad30a75ad3584644fc8d6e29c77985583982609))
* **components/tiles:** tokenize tile styles ([#3362](https://github.com/blackbaud/skyux/issues/3362)) ([28f2f63](https://github.com/blackbaud/skyux/commit/28f2f63eb48e75a18e748b4d9789447999fcd8ba))


### Bug Fixes

* **components/tabs:** adjust aria roles in mobile ([#3369](https://github.com/blackbaud/skyux/issues/3369)) ([2548d21](https://github.com/blackbaud/skyux/commit/2548d217fdbfc0831d909225a29c0f14eee44c8c))
* **components/theme:** darken borderless icon button color in default theme to handle new svg icons ([#3368](https://github.com/blackbaud/skyux/issues/3368)) ([7ad680f](https://github.com/blackbaud/skyux/commit/7ad680fbb3ca160b1ec2c1f16c337752528f3bc5))

## [12.2.0](https://github.com/blackbaud/skyux/compare/12.1.0...12.2.0) (2025-04-08)


### Features

* **components/config:** add `containerAliases` to `remoteModules` config ([#3358](https://github.com/blackbaud/skyux/issues/3358)) ([e3369d0](https://github.com/blackbaud/skyux/commit/e3369d01428fe13e5c1e3a22eecd67d812795435))
* **components/data-manager:** add data manager harnesses ([#3346](https://github.com/blackbaud/skyux/issues/3346)) ([92e7b3c](https://github.com/blackbaud/skyux/commit/92e7b3cac622b7f4c79b59c64205d90ca38b4fff))
* **components/indicators:** tokenize wait styles ([#3343](https://github.com/blackbaud/skyux/issues/3343)) ([fbd8969](https://github.com/blackbaud/skyux/commit/fbd89693f0391b071bacc515616554e22d9a713c))
* **components/manifest:** add support for `typedoc@0.28.2` ([#3357](https://github.com/blackbaud/skyux/issues/3357)) ([a5e7f17](https://github.com/blackbaud/skyux/commit/a5e7f17ca0a4f1e2650a330121be55a60b51d3bd))


### Bug Fixes

* add missing exports to the public API ([#3356](https://github.com/blackbaud/skyux/issues/3356)) ([a89730c](https://github.com/blackbaud/skyux/commit/a89730ce8377f6800c6bebc56c6f16f51f69f28a))
* **components/code-examples:** selection modal add item example uses correct button classes and order ([#3351](https://github.com/blackbaud/skyux/issues/3351)) ([d9dd3e6](https://github.com/blackbaud/skyux/commit/d9dd3e66e10cdb785c3b77d7beab3a5fcd78ede4))
* **components/data-manager:** toolbar should not overlap other elements ([#3340](https://github.com/blackbaud/skyux/issues/3340)) ([#3359](https://github.com/blackbaud/skyux/issues/3359)) ([30616ce](https://github.com/blackbaud/skyux/commit/30616ce10f626c7e49195088ec8f067a09889ecb))
* **components/docs-tools:** add "static" keyword to static class property definitions ([#3355](https://github.com/blackbaud/skyux/issues/3355)) ([a581b1b](https://github.com/blackbaud/skyux/commit/a581b1bd233c87722584c02f0e1e6ea2bda27168))
* **components/icon:** apply fill color to all child elements of icon symbol ([#3352](https://github.com/blackbaud/skyux/issues/3352)) ([5e4e71d](https://github.com/blackbaud/skyux/commit/5e4e71d267ceb5aab8cf6f294f686cc807e0cd59))
* **components/manifest:** add more granular control when adding `[@docs](https://github.com/docs)Ids` to documentation groups ([#3349](https://github.com/blackbaud/skyux/issues/3349)) ([2489b98](https://github.com/blackbaud/skyux/commit/2489b9830d022f6271567c5b292286bc65a15713))
* **components/manifest:** add support for directive input properties with type `InputSignalWithTransform` ([#3347](https://github.com/blackbaud/skyux/issues/3347)) ([f5b8f7d](https://github.com/blackbaud/skyux/commit/f5b8f7d1844acb5b2d92d9861c7a35cae9feab4d))
* **components/manifest:** mark properties as internal if JSDoc tag `[@internal](https://github.com/internal)` provided ([#3354](https://github.com/blackbaud/skyux/issues/3354)) ([2662ed2](https://github.com/blackbaud/skyux/commit/2662ed2284ffd01c6697e0c6127ee61ad58e773a))

## [11.49.2](https://github.com/blackbaud/skyux/compare/11.49.1...11.49.2) (2025-04-08)


### Bug Fixes

* **components/ag-grid:** hide AG Grid row dragging icon ([#3332](https://github.com/blackbaud/skyux/issues/3332)) ([90e04aa](https://github.com/blackbaud/skyux/commit/90e04aa9afca665d30171c225b8084ffe197230f))
* **components/data-manager:** toolbar should not overlap other elements ([#3340](https://github.com/blackbaud/skyux/issues/3340)) ([11b3126](https://github.com/blackbaud/skyux/commit/11b31264213e54164328f5df2c3a1104a2a42f7c))
* **components/indicators:** block-level wait should not overlap other elements ([#3339](https://github.com/blackbaud/skyux/issues/3339)) ([8016e7f](https://github.com/blackbaud/skyux/commit/8016e7f441cd58429d4d1ae7b66450d95a9777b0))

## [12.1.0](https://github.com/blackbaud/skyux/compare/12.0.0...12.1.0) (2025-04-03)


### Features

* **components/lists:** tokenize paging styles ([#3324](https://github.com/blackbaud/skyux/issues/3324)) ([cfb8b93](https://github.com/blackbaud/skyux/commit/cfb8b9330795e70b4dbd8e3fdcf9e1012c0de254))
* **components/tabs:** tokenize wizard styles ([#3338](https://github.com/blackbaud/skyux/issues/3338)) ([f741c2b](https://github.com/blackbaud/skyux/commit/f741c2b6062bf0ee5b30f9e0a7a69285790cf1c8))


### Bug Fixes

* **components/ag-grid:** hide AG Grid row dragging icon ([#3332](https://github.com/blackbaud/skyux/issues/3332)) ([#3341](https://github.com/blackbaud/skyux/issues/3341)) ([7c0846c](https://github.com/blackbaud/skyux/commit/7c0846c9195154299fde60dc6d30c62f1fc1c3f6))
* **components/icon:** ensure icon colors work in Firefox ([#3348](https://github.com/blackbaud/skyux/issues/3348)) ([a692d12](https://github.com/blackbaud/skyux/commit/a692d129cedf14aa08d99e0c08f7e49362a57c63))
* **components/packages:** harden migration collection versions ([#3335](https://github.com/blackbaud/skyux/issues/3335)) ([880d791](https://github.com/blackbaud/skyux/commit/880d7918ba5f496c9a925ef77ec20ac02d8d6352))
* use correct icon and best practices in code examples ([#3345](https://github.com/blackbaud/skyux/issues/3345)) ([659c380](https://github.com/blackbaud/skyux/commit/659c380b9716fd90fd1317307b7a72a0d37d3ea4))

## [12.0.0](https://github.com/blackbaud/skyux/compare/12.0.0-beta.5...12.0.0) (2025-04-02)


### ⚠ BREAKING CHANGES

* drop support for Angular 18 ([#2969](https://github.com/blackbaud/skyux/issues/2969))
* **components/ag-grid:** drop support for AG Grid 32 ([#3121](https://github.com/blackbaud/skyux/issues/3121))
* **components/core:** update querySelector method signature ([#3282](https://github.com/blackbaud/skyux/issues/3282))
* **components/forms:** revert `fileClick` event to no longer download attached file ([#3284](https://github.com/blackbaud/skyux/issues/3284)) The file attachment `fileClick` event will no longer download files for consumer. This change is reverting back to previous interactions where if a consumer does want clicking the name of a file to download it, they will have to hook into the `fileClick` event. Code examples have been reverted to showcase how to accomplish this.
* **components/forms:** file attachment components now wait for system dialogs to close before handling files so that errors are read to screen readers appropriately ([#3073](https://github.com/blackbaud/skyux/issues/3073))
* **components/help-inline:** remove TemplateRef return type on getPopoverContent ([#3176](https://github.com/blackbaud/skyux/issues/3176)) The `getPopoverContent()` method on the help inline harness had a return type of `TemplateRef | string | undefined` despite only returning strings if they existed. This has been corrected and reflected in all consuming component harnesses.
* **components/indicators:** remove forwarded exports from `@skyux/help-inline` and `@skyux/icon` ([#3069](https://github.com/blackbaud/skyux/issues/3069))
* **components/lookup:** remove flag from country field input ([#3166](https://github.com/blackbaud/skyux/issues/3166)) ([f9a25be](https://github.com/blackbaud/skyux/commit/f9a25bea521495419317e7e9b4f8c61643316bf4)) The flag has been removed from the country field's input box. Due to this change, the component's `hideSelectedCountryFlag` input has been removed along with the test harness' `countryFlagIsVisible` method.
* **components/modals:** confirm discarding changes when canceling modal using  directive ([#3246](https://github.com/blackbaud/skyux/issues/3246)) ([95a2162](https://github.com/blackbaud/skyux/commit/95a216230dc9dd36d191dc50ed045b5296553577))


### Features

* **components/theme:** include modern v2 design tokens in generated styles ([#3309](https://github.com/blackbaud/skyux/issues/3309)) ([cf4ccb0](https://github.com/blackbaud/skyux/commit/cf4ccb06e040d6c6ab70bc00d6881e88fa42a5b1))
* **components/ag-grid:** additional schematics for AG Grid 33 ([#3312](https://github.com/blackbaud/skyux/issues/3312)) ([77333dd](https://github.com/blackbaud/skyux/commit/77333dd1d79153960f1ca8bac6f9c585a76cfa91))
* **components/ag-grid:** update to AG Grid 33.2.1 ([#3313](https://github.com/blackbaud/skyux/issues/3313)) ([7a8b80c](https://github.com/blackbaud/skyux/commit/7a8b80c5c9eab181b12d39b1b6bd9eb674ebfae4))
* **components/theme:** theme service validates if branding is available for the current theme when applying brands ([#3301](https://github.com/blackbaud/skyux/issues/3301)) ([b35604f](https://github.com/blackbaud/skyux/commit/b35604f29b0eafb29e16351b9478a7ddf1b159dc))
* **components/config:** add theme brand properties to config theming object ([#3293](https://github.com/blackbaud/skyux/issues/3293)) ([5963a4f](https://github.com/blackbaud/skyux/commit/5963a4f0f5eae46249bc076bb7e13e742fcbe43c))
* **components/forms:** revert `fileClick` event to no longer download attached file ([#3284](https://github.com/blackbaud/skyux/issues/3284)) ([d412024](https://github.com/blackbaud/skyux/commit/d41202416a8b4d40ba7c0a935e830b4f23ce03f6))
* **components/help-inline:** use solid icon for help inline ([#3292](https://github.com/blackbaud/skyux/issues/3292)) ([ba46769](https://github.com/blackbaud/skyux/commit/ba46769a895263094405b61acb25fe161ba6492f))
* **components/icon:** add additional icon sizes, change default size to medium ([#3258](https://github.com/blackbaud/skyux/issues/3258)) ([19418bd](https://github.com/blackbaud/skyux/commit/19418bd08cbc0c60c99a3184e0782ae57899a931))
* **components/indicators:** add text highlight harness ([#3277](https://github.com/blackbaud/skyux/issues/3277)) ([#3288](https://github.com/blackbaud/skyux/issues/3288)) ([6e5fa8f](https://github.com/blackbaud/skyux/commit/6e5fa8f9c13f71504abf64cff193dd810fb699dc))
* **components/phone-field:** close country field when focus leaves phone field ([#3281](https://github.com/blackbaud/skyux/issues/3281)) ([adcc32b](https://github.com/blackbaud/skyux/commit/adcc32b6265988d3a6ad9fd7339fffaa29278ccc))
* **components/theme:** initialize styles from remote source when theme branding is enabled ([#3289](https://github.com/blackbaud/skyux/issues/3289)) ([1dc6a41](https://github.com/blackbaud/skyux/commit/1dc6a415116a155b059ca4dc764d6216a3091c34))
* **components/ag-grid:** add schematics for changes in AG Grid 33 ([#3279](https://github.com/blackbaud/skyux/issues/3279)) ([28a7ac7](https://github.com/blackbaud/skyux/commit/28a7ac7463950076be3b4be76d8e2117466a1c73))
* **components/lists:** add infinite scroll test harness ([#3268](https://github.com/blackbaud/skyux/issues/3268)) ([#3272](https://github.com/blackbaud/skyux/issues/3272)) ([a65d9f3](https://github.com/blackbaud/skyux/commit/a65d9f384bea3410fe65e7348d22ab825439b2b9))
* **components/lists:** add sort harnesses ([#3265](https://github.com/blackbaud/skyux/issues/3265)) ([#3278](https://github.com/blackbaud/skyux/issues/3278)) ([ef4e703](https://github.com/blackbaud/skyux/commit/ef4e7037766baa6fbc2049327d0d484a1195051f))
* **components/pages:** links filtered with `SkyHrefResolverService` ([#3250](https://github.com/blackbaud/skyux/issues/3250)) ([33aecc3](https://github.com/blackbaud/skyux/commit/33aecc3387ba36f656d9fd4f1a1636503232eb2a))
* **components/theme:** add ability to specify a brand through `SkyThemeService` ([#3248](https://github.com/blackbaud/skyux/issues/3248)) ([41e7d3a](https://github.com/blackbaud/skyux/commit/41e7d3a56f4ecfffef14f4a2be3a12ff94174d80))
* **components/ag-grid:** set background color for boxes and tiles ([#3247](https://github.com/blackbaud/skyux/issues/3247)) ([de75b7d](https://github.com/blackbaud/skyux/commit/de75b7dda71fc14e5a81e2cba78c26fed163e9ad))
* **components/modals:** confirm discarding changes when canceling modal using  directive ([#3246](https://github.com/blackbaud/skyux/issues/3246)) ([95a2162](https://github.com/blackbaud/skyux/commit/95a216230dc9dd36d191dc50ed045b5296553577))
* **components/packages:** add schematic to convert existing icons to new `iconName` ([#3256](https://github.com/blackbaud/skyux/issues/3256)) ([b509c7f](https://github.com/blackbaud/skyux/commit/b509c7fa7aa0437a67435b250325ce53bf5e8ea6))
* remove documentation.json files from component releases ([#3253](https://github.com/blackbaud/skyux/issues/3253)) ([2c38c32](https://github.com/blackbaud/skyux/commit/2c38c324c050255d1cc605f3f72f3c9e29a3d6d7))
* **components/icon:** remove inline styles from SVG sprite ([#3243](https://github.com/blackbaud/skyux/issues/3243)) ([ed1aac8](https://github.com/blackbaud/skyux/commit/ed1aac8ce7574dbdc7232381e7fef922fc8a596b))
* **components/icon:** pull in updated icon manifest ([#3233](https://github.com/blackbaud/skyux/issues/3233)) ([4aad9ab](https://github.com/blackbaud/skyux/commit/4aad9ab189a5df5b27996ce83de8c1d3662e9753))
* **components/icon:** update SVG icon positioning, convert all icons ([#3117](https://github.com/blackbaud/skyux/issues/3117)) ([92a8eb6](https://github.com/blackbaud/skyux/commit/92a8eb624ad6c4786d0088a289dc7fc9b5cde40e))
* **components/packages:** add schematic to set size input on existing icons ([#3227](https://github.com/blackbaud/skyux/issues/3227)) ([239b1e9](https://github.com/blackbaud/skyux/commit/239b1e9a4c9e434f49a47ef81d85342cc61ae4ac))
* **components/packages:** remove eslint comments for prefer-standalone-component rule ([#3230](https://github.com/blackbaud/skyux/issues/3230)) ([757c8fe](https://github.com/blackbaud/skyux/commit/757c8fe11a5332642166058bf950d86b3782c185))
* **components/code-examples:** add titles for all examples ([#3212](https://github.com/blackbaud/skyux/issues/3212)) ([c8f711d](https://github.com/blackbaud/skyux/commit/c8f711d6c253a1f10c9bc4fd3df3814504e773eb))
* **components/docs-tools:** add `ExampleHelpService` to code examples ([#3217](https://github.com/blackbaud/skyux/issues/3217)) ([29ffc6e](https://github.com/blackbaud/skyux/commit/29ffc6e4ddb3b676e05d59ceeebca545e0d42ad6))
* support Angular 19.2 ([#3202](https://github.com/blackbaud/skyux/issues/3202)) ([376b5ee](https://github.com/blackbaud/skyux/commit/376b5ee74d96142a6dab555bddeaddea091a4b99))
* **components/docs-tools:** add category-tag, clipboard, code-highlight, heading-anchor, showcase, table of contents, and type definition components (internal use only) ([#3204](https://github.com/blackbaud/skyux/issues/3204)) ([505e8ac](https://github.com/blackbaud/skyux/commit/505e8ac1aa392e04da97fca55e3a48cdbf5ba878))
* **components/docs-tools:** add global stylesheet; demos in code examples application ([#3211](https://github.com/blackbaud/skyux/issues/3211)) ([aa0318a](https://github.com/blackbaud/skyux/commit/aa0318ad5c552e21779a157cdf9f134dc29a82fd))
* **components/manifest:** separate class properties and methods; validate docsIds; add package information; fix output for property accessors; add repo URLs to each type ([#3196](https://github.com/blackbaud/skyux/issues/3196)) ([c18e533](https://github.com/blackbaud/skyux/commit/c18e5336c9b8a5739ed937a80b53973169585dbf))
* **components/ag-grid:** support AG Grid 33.0 ([#3121](https://github.com/blackbaud/skyux/issues/3121))
* **components/lookup:** country field displays hint text within the dropdown before a search is executed ([#3179](https://github.com/blackbaud/skyux/issues/3179)) ([9283bbf](https://github.com/blackbaud/skyux/commit/9283bbfb57fd187d4d5b1484255db28edff98d1b))
* **components/modals:** support `fit` layout in modal content ([#3181](https://github.com/blackbaud/skyux/issues/3181)) ([#3199](https://github.com/blackbaud/skyux/issues/3199)) ([8182967](https://github.com/blackbaud/skyux/commit/8182967320306b8bdd7971172d659c5d0b36a30e))
* **components/avatar:** tokenize avatar styles ([#3164](https://github.com/blackbaud/skyux/issues/3164)) ([b497851](https://github.com/blackbaud/skyux/commit/b49785195772d97e6ccf85180872dc374d5e16af))
* **components/help-inline:** remove TemplateRef return type on getPopoverContent ([#3176](https://github.com/blackbaud/skyux/issues/3176)) ([9e200ef](https://github.com/blackbaud/skyux/commit/9e200ef7b425433014c1c58be7094f91ed29195f))
* **components/layout:** tokenize text expand styles ([#3161](https://github.com/blackbaud/skyux/issues/3161)) ([f9362cf](https://github.com/blackbaud/skyux/commit/f9362cfbe3139b8ddc1341cf31d1df8dd4c54680))
* **components/lookup:** lookup and country field input contents are selected automatically on focus ([#3167](https://github.com/blackbaud/skyux/issues/3167)) ([b7e3b85](https://github.com/blackbaud/skyux/commit/b7e3b85cac028170e18aa2aade8b38f80b8fa3aa))
* **components/lookup:** remove flag from country field input ([#3166](https://github.com/blackbaud/skyux/issues/3166)) ([f9a25be](https://github.com/blackbaud/skyux/commit/f9a25bea521495419317e7e9b4f8c61643316bf4))
* **components/errors:** tokenize error styles ([#3123](https://github.com/blackbaud/skyux/issues/3123)) ([42888cf](https://github.com/blackbaud/skyux/commit/42888cfe6775edea1b36797e321edfc251337895))
* **components/flyout:** tokenize flyout styles ([#3098](https://github.com/blackbaud/skyux/issues/3098)) ([2866813](https://github.com/blackbaud/skyux/commit/2866813ddea6456e561b5ee9c5539d4685c7f840))
* **components/inline-form:** tokenize inline form styles ([#3116](https://github.com/blackbaud/skyux/issues/3116)) ([ec58102](https://github.com/blackbaud/skyux/commit/ec581023dc089425f344c6916de5fa4688559e6a))
* **components/layout:** tokenize inline delete styles ([#3111](https://github.com/blackbaud/skyux/issues/3111)) ([7c3407a](https://github.com/blackbaud/skyux/commit/7c3407afdc9285d845427c4853b7468f9e7c328d))
* **components/pages:** tokenize action hub styles ([#3109](https://github.com/blackbaud/skyux/issues/3109)) ([74b697c](https://github.com/blackbaud/skyux/commit/74b697c5b8942510aee3666ba38fde7323a12e9d))
* **components/split-view:** tokenize split view styles ([#3119](https://github.com/blackbaud/skyux/issues/3119)) ([14adddd](https://github.com/blackbaud/skyux/commit/14addddc2dc726efe72335448c8b88ca57a738e4))
* **components/forms:** file attachment components now wait for system dialogs to close before handling files so that errors are read to screen readers appropriately ([#3073](https://github.com/blackbaud/skyux/issues/3073)) ([847c970](https://github.com/blackbaud/skyux/commit/847c970f1a4b796a66f346af478550f8db403991))
* **components/indicators:** remove forwarded exports from `@skyux/help-inline` and `@skyux/icon` ([#3069](https://github.com/blackbaud/skyux/issues/3069)) ([e2e3883](https://github.com/blackbaud/skyux/commit/e2e3883a07281a689beef3089f482c9693f2014d))
* **components/layout:** tokenize fluid grid styles ([#3090](https://github.com/blackbaud/skyux/issues/3090)) ([f7cf004](https://github.com/blackbaud/skyux/commit/f7cf004a56b72dbbc8173e8a0bad52e04cff0943))
* **sdk/skyux-eslint:** add linting rule to detect the use of legacy icons ([#3061](https://github.com/blackbaud/skyux/issues/3061)) ([1abcf12](https://github.com/blackbaud/skyux/commit/1abcf121d473eaa9ff335f41dd84507a72ee4aab))
* add support for `google-libphonenumber@3.2.40` and `intl-tel-input@25.2.1` ([#3002](https://github.com/blackbaud/skyux/issues/3002)) ([7e5a67e](https://github.com/blackbaud/skyux/commit/7e5a67e2afb7f41b54c292cf84895e16a2547e7d))
* **components/action-bars:** tokenize summary action bar styles ([#3040](https://github.com/blackbaud/skyux/issues/3040)) ([db667a9](https://github.com/blackbaud/skyux/commit/db667a9dd2d1f0532e9385530f0af920832d4522))
* **components/layout:** tokenize description list styles ([#3043](https://github.com/blackbaud/skyux/issues/3043)) ([4213dac](https://github.com/blackbaud/skyux/commit/4213dac7a1739878a30e7ae3b4d91732fdbfe452))
* **components/lists:** tokenize filter styles ([#3019](https://github.com/blackbaud/skyux/issues/3019)) ([25f180e](https://github.com/blackbaud/skyux/commit/25f180ebfd78599d7a5dcc5600069dd39591dc41))
* **components/pages:** tokenize page, page header, link lists ([#3030](https://github.com/blackbaud/skyux/issues/3030)) ([9de9521](https://github.com/blackbaud/skyux/commit/9de95213ce499091aff37dc1c4916d938ed24fa3))
* **components/tabs:** tokenize sectioned form styles ([#3033](https://github.com/blackbaud/skyux/issues/3033)) ([650282b](https://github.com/blackbaud/skyux/commit/650282b436e5962c6e82fa30dd5d330d0c82633a))
* **components/tabs:** tokenize vertical tabset styles ([#3015](https://github.com/blackbaud/skyux/issues/3015)) ([b06bdcb](https://github.com/blackbaud/skyux/commit/b06bdcbe8c6a4afad0202f2bb1ca3a5215466ba4))
* add support for Angular 19 ([#2969](https://github.com/blackbaud/skyux/issues/2969)) ([91a91d9](https://github.com/blackbaud/skyux/commit/91a91d97b860cf88ee526a1a0a00adc178b6f53a))


### Bug Fixes

* **components/docs-tools:** set correct path for type definition anchor links ([#3322](https://github.com/blackbaud/skyux/issues/3322)) ([1e53503](https://github.com/blackbaud/skyux/commit/1e535036000aa14bb381fb03f9c50809e1434dcc))
* **components/packages:** only set `size` on icon component if `iconSize` not set ([#3329](https://github.com/blackbaud/skyux/issues/3329)) ([5a4f805](https://github.com/blackbaud/skyux/commit/5a4f8056a4cf281e6ddc300988dc6bbaee90cb91))
* **sdk/skyux-eslint:** set module resolution to "Node16" to address pathing issues with `@typescript-eslint/utils` ([#3316](https://github.com/blackbaud/skyux/issues/3316)) ([cc6922d](https://github.com/blackbaud/skyux/commit/cc6922ddf051ed47b6fa5d94d9ec21ee4f99bf46))
* **components/layout:** use smaller action button icon at xs breakpoint ([#3308](https://github.com/blackbaud/skyux/issues/3308)) ([92a23e8](https://github.com/blackbaud/skyux/commit/92a23e8a3f52a113bbcb7eb87a0af7c74d47c7d3))
* **components/lookup:** add hover state for selection modal when using single select mode ([#3306](https://github.com/blackbaud/skyux/issues/3306)) ([ded8e47](https://github.com/blackbaud/skyux/commit/ded8e4723f6765f2fcf3b1d520e2679b1a20bb6e))
* **components/lookup:** use correct spacing in search icons ([#3311](https://github.com/blackbaud/skyux/issues/3311)) ([a8b8285](https://github.com/blackbaud/skyux/commit/a8b8285387719173ee321d75cfa058915429e617))
* update icon mappings for schematic and lint rule ([#3299](https://github.com/blackbaud/skyux/issues/3299)) ([29fffb8](https://github.com/blackbaud/skyux/commit/29fffb8dd9a349f2a9102ba9a417fa4c83fd8d2a))
* **components/ag-grid:** use correct spacing in ag-grid header buttons ([#3290](https://github.com/blackbaud/skyux/issues/3290)) ([029cb36](https://github.com/blackbaud/skyux/commit/029cb368d65f18dae1ec4b394a3492a04e755b4b))
* **components/core:** update querySelector method signature ([#3282](https://github.com/blackbaud/skyux/issues/3282)) ([50d196c](https://github.com/blackbaud/skyux/commit/50d196c001e6eb35ea81f4fb1bae6cd8bb4113a7))
* **components/packages:** add SKY UX stylesheets to new projects when `styles` array missing ([#3291](https://github.com/blackbaud/skyux/issues/3291)) ([2e78ef3](https://github.com/blackbaud/skyux/commit/2e78ef370818e61f3fe5dab6531805c3e13e523e))
* **components/theme:** baseline align inline link buttons ([#3286](https://github.com/blackbaud/skyux/issues/3286)) ([2977403](https://github.com/blackbaud/skyux/commit/29774037215476a244c67acd1f5ec57aaaa1378d))
* **components/docs-tools:** adjust heading anchors to fit within viewport ([#3276](https://github.com/blackbaud/skyux/issues/3276)) ([9359910](https://github.com/blackbaud/skyux/commit/935991026533e6c1d38006d36a099cb46d5ae7cc))
* **components/forms:** file attachment code examples fix double download ([#3267](https://github.com/blackbaud/skyux/issues/3267)) ([#3271](https://github.com/blackbaud/skyux/issues/3271)) ([9575d86](https://github.com/blackbaud/skyux/commit/9575d8634d06cc5c85f5795554c88eab3c827749))
* **components/packages:** icon size schematic does not add extra property if size already exists and is the first property on the icon ([#3264](https://github.com/blackbaud/skyux/issues/3264)) ([c3e0203](https://github.com/blackbaud/skyux/commit/c3e0203994a822294cf410c0aca38255f65466c6))
* **components/docs-tools:** add @skyux/packages/polyfills to StackBlitz launcher ([#3255](https://github.com/blackbaud/skyux/issues/3255)) ([384411a](https://github.com/blackbaud/skyux/commit/384411a1d7d529fdb5ef0e09bf863be2cdb29603))
* **components/docs-tools:** make `@skyux/manifest` a dependency, not a peer ([#3257](https://github.com/blackbaud/skyux/issues/3257)) ([7b03ac5](https://github.com/blackbaud/skyux/commit/7b03ac589cac6a80b3bbcea4df4c71c78484374a))
* **components/docs-tools:** various adjustments to showcase and code example viewer components ([#3240](https://github.com/blackbaud/skyux/issues/3240)) ([09d67a6](https://github.com/blackbaud/skyux/commit/09d67a633f6837a95637eab782e5a0c8a9f14549))
* **components/code-examples:** remove extra font class from repeater titles in code examples ([#3220](https://github.com/blackbaud/skyux/issues/3220)) ([43b0856](https://github.com/blackbaud/skyux/commit/43b085632ce7340bd2993e562d765d208c4b5296))
* adjust `ng2-dragula` override ranges ([#3223](https://github.com/blackbaud/skyux/issues/3223)) ([4114d98](https://github.com/blackbaud/skyux/commit/4114d98cefa3836cf0ebbc75389b80ce8716e783))
* **components/code-examples:** provide example service to prevent timeouts ([#3214](https://github.com/blackbaud/skyux/issues/3214)) ([1b0babf](https://github.com/blackbaud/skyux/commit/1b0babf4356a847f516fd4d38fecfb194a6a1131))
* **components/packages:** fix test timeouts related to SSR ([#3215](https://github.com/blackbaud/skyux/issues/3215)) ([87802f9](https://github.com/blackbaud/skyux/commit/87802f94da90582a6b4bd3b33e26cba273162cb7))
* **components/icon:** migrate harness types from @skyux/indicators/testing ([#3197](https://github.com/blackbaud/skyux/issues/3197)) ([3fe7edc](https://github.com/blackbaud/skyux/commit/3fe7edc282a190abc840ba7f1c97096d37c6b01f))
* **components/core:** remove live announcer message from DOM after a set duration ([#3178](https://github.com/blackbaud/skyux/issues/3178)) ([de695e1](https://github.com/blackbaud/skyux/commit/de695e1be4881b141edd36fb1045fab40a7a3a7d))
* **components/layout:** exclude controls text content when returning heading text for the box harness ([#3156](https://github.com/blackbaud/skyux/issues/3156)) ([ec018cd](https://github.com/blackbaud/skyux/commit/ec018cd51da808c147d910f9ac359cb06e9f2b17))


### Deprecations

* deprecated action button icon `iconType` input and checkbox and radio button `icon` inputs in favor of new `iconName` input which utilizes SVG icons ([#3062](https://github.com/blackbaud/skyux/issues/3062)) ([567f922](https://github.com/blackbaud/skyux/commit/567f922f75a6f7943bc7a0100060f47de0b73ef8))
* **components/layout:** mark all definition list components as deprecated; use `SkyDescriptionListModule` instead ([#2970](https://github.com/blackbaud/skyux/issues/2970)) ([3ebe2df](https://github.com/blackbaud/skyux/commit/3ebe2dfcd7a4411a4a44ffc6dd72ba14b665e2b0))

## [12.0.0-beta.5](https://github.com/blackbaud/skyux/compare/12.0.0-beta.4...12.0.0-beta.5) (2025-04-02)


### Features

* **components/lookup:** add `allowAnyValue` and `highlightSearchText` to SkyAgGridAutocompleteProperties ([a6d387b](https://github.com/blackbaud/skyux/commit/a6d387bfca431cb97ca240b5dcf5c927a07ff8ae))


### Bug Fixes

* **components/docs-tools:** set correct path for type definition anchor links ([#3322](https://github.com/blackbaud/skyux/issues/3322)) ([1e53503](https://github.com/blackbaud/skyux/commit/1e535036000aa14bb381fb03f9c50809e1434dcc))
* **components/packages:** only set `size` on icon component if `iconSize` not set ([#3329](https://github.com/blackbaud/skyux/issues/3329)) ([5a4f805](https://github.com/blackbaud/skyux/commit/5a4f8056a4cf281e6ddc300988dc6bbaee90cb91))
* **components/tabs:** accessibility tests for sectioned-form in mobile view ([#3326](https://github.com/blackbaud/skyux/issues/3326)) ([#3327](https://github.com/blackbaud/skyux/issues/3327)) ([74ce695](https://github.com/blackbaud/skyux/commit/74ce6950b7d9756bac5d9a39d48756cea3604e62))
* fix icon mapping for previous `usd` icon ([#3323](https://github.com/blackbaud/skyux/issues/3323)) ([3d7829a](https://github.com/blackbaud/skyux/commit/3d7829a15199df3e63573437b6a74d84f6cad72c))

## [11.49.1](https://github.com/blackbaud/skyux/compare/11.49.0...11.49.1) (2025-04-02)


### Bug Fixes

* **components/tabs:** accessibility tests for sectioned-form in mobile view ([#3326](https://github.com/blackbaud/skyux/issues/3326)) ([14e95c6](https://github.com/blackbaud/skyux/commit/14e95c6766d4e5824aadbcb4c69fcc253a52d2b8))

## [12.0.0-beta.4](https://github.com/blackbaud/skyux/compare/12.0.0-beta.3...12.0.0-beta.4) (2025-04-01)


### Features

* **components/theme:** include modern v2 design tokens in generated styles ([#3309](https://github.com/blackbaud/skyux/issues/3309)) ([cf4ccb0](https://github.com/blackbaud/skyux/commit/cf4ccb06e040d6c6ab70bc00d6881e88fa42a5b1))


### Bug Fixes

* **sdk/skyux-eslint:** set module resolution to "Node16" to address pathing issues with `@typescript-eslint/utils` ([#3316](https://github.com/blackbaud/skyux/issues/3316)) ([cc6922d](https://github.com/blackbaud/skyux/commit/cc6922ddf051ed47b6fa5d94d9ec21ee4f99bf46))

## [12.0.0-beta.3](https://github.com/blackbaud/skyux/compare/12.0.0-beta.2...12.0.0-beta.3) (2025-03-31)


### Features

* **components/ag-grid:** add `valueResourceObservable` parameter for validator tooltip cell type ([#3298](https://github.com/blackbaud/skyux/issues/3298)) ([#3304](https://github.com/blackbaud/skyux/issues/3304)) ([9290e76](https://github.com/blackbaud/skyux/commit/9290e76e5784acc3aaf472eec2254f13aa01a176))
* **components/ag-grid:** additional schematics for AG Grid 33 ([#3312](https://github.com/blackbaud/skyux/issues/3312)) ([77333dd](https://github.com/blackbaud/skyux/commit/77333dd1d79153960f1ca8bac6f9c585a76cfa91))
* **components/ag-grid:** update to AG Grid 33.2.1 ([#3313](https://github.com/blackbaud/skyux/issues/3313)) ([7a8b80c](https://github.com/blackbaud/skyux/commit/7a8b80c5c9eab181b12d39b1b6bd9eb674ebfae4))
* **components/lookup:** add `allowAnyValue` and `highlightSearchText` to autocomplete ([#3310](https://github.com/blackbaud/skyux/issues/3310)) ([194e481](https://github.com/blackbaud/skyux/commit/194e48151440f8422fef252c386207f94dc21968))


### Bug Fixes

* **components/layout:** use smaller action button icon at xs breakpoint ([#3308](https://github.com/blackbaud/skyux/issues/3308)) ([92a23e8](https://github.com/blackbaud/skyux/commit/92a23e8a3f52a113bbcb7eb87a0af7c74d47c7d3))
* **components/lookup:** add hover state for selection modal when using single select mode ([#3306](https://github.com/blackbaud/skyux/issues/3306)) ([ded8e47](https://github.com/blackbaud/skyux/commit/ded8e4723f6765f2fcf3b1d520e2679b1a20bb6e))
* **components/lookup:** use correct spacing in search icons ([#3311](https://github.com/blackbaud/skyux/issues/3311)) ([a8b8285](https://github.com/blackbaud/skyux/commit/a8b8285387719173ee321d75cfa058915429e617))

## [11.49.0](https://github.com/blackbaud/skyux/compare/11.48.0...11.49.0) (2025-03-27)


### Features

* **components/ag-grid:** add `valueResourceObservable` parameter for validator tooltip cell type ([#3298](https://github.com/blackbaud/skyux/issues/3298)) ([4ade97e](https://github.com/blackbaud/skyux/commit/4ade97e0fdc7259fbeb313af662b0cdfd7442bf5))

## [12.0.0-beta.2](https://github.com/blackbaud/skyux/compare/12.0.0-beta.1...12.0.0-beta.2) (2025-03-27)


### Features

* **components/theme:** theme service validates if branding is available for the current theme when applying brands ([#3301](https://github.com/blackbaud/skyux/issues/3301)) ([b35604f](https://github.com/blackbaud/skyux/commit/b35604f29b0eafb29e16351b9478a7ddf1b159dc))

## [12.0.0-beta.1](https://github.com/blackbaud/skyux/compare/12.0.0-beta.0...12.0.0-beta.1) (2025-03-27)


### Bug Fixes

* update icon mappings for schematic and lint rule ([#3299](https://github.com/blackbaud/skyux/issues/3299)) ([29fffb8](https://github.com/blackbaud/skyux/commit/29fffb8dd9a349f2a9102ba9a417fa4c83fd8d2a))

## [11.48.0](https://github.com/blackbaud/skyux/compare/11.47.0...11.48.0) (2025-03-25)


### Features

* **components/indicators:** add text highlight harness ([#3277](https://github.com/blackbaud/skyux/issues/3277)) ([264d412](https://github.com/blackbaud/skyux/commit/264d412f6e7e53a561981ae9fc9f48ecbb7195f1))

## [12.0.0-beta.0](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.15...12.0.0-beta.0) (2025-03-26)


### ⚠ BREAKING CHANGES

* **components/phone-field:** close country field when focus leaves phone field ([#3281](https://github.com/blackbaud/skyux/issues/3281)) ([adcc32b](https://github.com/blackbaud/skyux/commit/adcc32b6265988d3a6ad9fd7339fffaa29278ccc))
* **components/forms:** revert `fileClick` event to no longer download attached file ([#3284](https://github.com/blackbaud/skyux/issues/3284))
* **components/core:** update querySelector method signature ([#3282](https://github.com/blackbaud/skyux/issues/3282))

### Features

* **components/config:** add theme brand properties to config theming object ([#3293](https://github.com/blackbaud/skyux/issues/3293)) ([5963a4f](https://github.com/blackbaud/skyux/commit/5963a4f0f5eae46249bc076bb7e13e742fcbe43c))
* **components/forms:** revert `fileClick` event to no longer download attached file ([#3284](https://github.com/blackbaud/skyux/issues/3284)) ([d412024](https://github.com/blackbaud/skyux/commit/d41202416a8b4d40ba7c0a935e830b4f23ce03f6))
* **components/help-inline:** use solid icon for help inline ([#3292](https://github.com/blackbaud/skyux/issues/3292)) ([ba46769](https://github.com/blackbaud/skyux/commit/ba46769a895263094405b61acb25fe161ba6492f))
* **components/icon:** add additional icon sizes, change default size to medium ([#3258](https://github.com/blackbaud/skyux/issues/3258)) ([19418bd](https://github.com/blackbaud/skyux/commit/19418bd08cbc0c60c99a3184e0782ae57899a931))
* **components/indicators:** add text highlight harness ([#3277](https://github.com/blackbaud/skyux/issues/3277)) ([#3288](https://github.com/blackbaud/skyux/issues/3288)) ([6e5fa8f](https://github.com/blackbaud/skyux/commit/6e5fa8f9c13f71504abf64cff193dd810fb699dc))
* **components/phone-field:** close country field when focus leaves phone field ([#3281](https://github.com/blackbaud/skyux/issues/3281)) ([adcc32b](https://github.com/blackbaud/skyux/commit/adcc32b6265988d3a6ad9fd7339fffaa29278ccc))
* **components/theme:** initialize styles from remote source when theme branding is enabled ([#3289](https://github.com/blackbaud/skyux/issues/3289)) ([1dc6a41](https://github.com/blackbaud/skyux/commit/1dc6a415116a155b059ca4dc764d6216a3091c34))


### Bug Fixes

* **components/ag-grid:** use correct spacing in ag-grid header buttons ([#3290](https://github.com/blackbaud/skyux/issues/3290)) ([029cb36](https://github.com/blackbaud/skyux/commit/029cb368d65f18dae1ec4b394a3492a04e755b4b))
* **components/core:** update querySelector method signature ([#3282](https://github.com/blackbaud/skyux/issues/3282)) ([50d196c](https://github.com/blackbaud/skyux/commit/50d196c001e6eb35ea81f4fb1bae6cd8bb4113a7))
* **components/packages:** add SKY UX stylesheets to new projects when `styles` array missing ([#3291](https://github.com/blackbaud/skyux/issues/3291)) ([2e78ef3](https://github.com/blackbaud/skyux/commit/2e78ef370818e61f3fe5dab6531805c3e13e523e))
* **components/theme:** baseline align inline link buttons ([#3286](https://github.com/blackbaud/skyux/issues/3286)) ([2977403](https://github.com/blackbaud/skyux/commit/29774037215476a244c67acd1f5ec57aaaa1378d))

## [12.0.0-alpha.15](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.14...12.0.0-alpha.15) (2025-03-24)


### Features

* **components/ag-grid:** add schematics for changes in AG Grid 33 ([#3279](https://github.com/blackbaud/skyux/issues/3279)) ([28a7ac7](https://github.com/blackbaud/skyux/commit/28a7ac7463950076be3b4be76d8e2117466a1c73))
* **components/lists:** add infinite scroll test harness ([#3268](https://github.com/blackbaud/skyux/issues/3268)) ([#3272](https://github.com/blackbaud/skyux/issues/3272)) ([a65d9f3](https://github.com/blackbaud/skyux/commit/a65d9f384bea3410fe65e7348d22ab825439b2b9))
* **components/lists:** add sort harnesses ([#3265](https://github.com/blackbaud/skyux/issues/3265)) ([#3278](https://github.com/blackbaud/skyux/issues/3278)) ([ef4e703](https://github.com/blackbaud/skyux/commit/ef4e7037766baa6fbc2049327d0d484a1195051f))
* **components/pages:** links filtered with `SkyHrefResolverService` ([#3250](https://github.com/blackbaud/skyux/issues/3250)) ([33aecc3](https://github.com/blackbaud/skyux/commit/33aecc3387ba36f656d9fd4f1a1636503232eb2a))
* **sdk/prettier-schematics:** add support for ESLint flat config ([#3280](https://github.com/blackbaud/skyux/issues/3280)) ([7901602](https://github.com/blackbaud/skyux/commit/790160225b951835839a8ccb65ffbce694ad04ff))


### Bug Fixes

* **components/docs-tools:** adjust heading anchors to fit within viewport ([#3276](https://github.com/blackbaud/skyux/issues/3276)) ([9359910](https://github.com/blackbaud/skyux/commit/935991026533e6c1d38006d36a099cb46d5ae7cc))
* **components/forms:** file attachment code examples fix double download ([#3267](https://github.com/blackbaud/skyux/issues/3267)) ([#3271](https://github.com/blackbaud/skyux/issues/3271)) ([9575d86](https://github.com/blackbaud/skyux/commit/9575d8634d06cc5c85f5795554c88eab3c827749))

## [11.47.0](https://github.com/blackbaud/skyux/compare/11.46.1...11.47.0) (2025-03-21)


### Features

* **components/lists:** add infinite scroll test harness ([#3268](https://github.com/blackbaud/skyux/issues/3268)) ([f581abe](https://github.com/blackbaud/skyux/commit/f581abe6018791c07f8c5c98876e75a5c26e6470))
* **components/lists:** add sort harnesses ([#3265](https://github.com/blackbaud/skyux/issues/3265)) ([e2ec342](https://github.com/blackbaud/skyux/commit/e2ec342ee04534f7a8334e57b123f0bb8ac6a04b))


### Bug Fixes

* **components/forms:** file attachment code examples fix double download ([#3267](https://github.com/blackbaud/skyux/issues/3267)) ([791e6b3](https://github.com/blackbaud/skyux/commit/791e6b36e669c5442dae660861f717e2a5cf94b1))

## [12.0.0-alpha.14](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.13...12.0.0-alpha.14) (2025-03-19)


### Features

* **components/theme:** add ability to specify a brand through `SkyThemeService` ([#3248](https://github.com/blackbaud/skyux/issues/3248)) ([41e7d3a](https://github.com/blackbaud/skyux/commit/41e7d3a56f4ecfffef14f4a2be3a12ff94174d80))


### Bug Fixes

* **components/packages:** icon size schematic does not add extra property if size already exists and is the first property on the icon ([#3264](https://github.com/blackbaud/skyux/issues/3264)) ([c3e0203](https://github.com/blackbaud/skyux/commit/c3e0203994a822294cf410c0aca38255f65466c6))
* **components/theme:** viewport space check ([#3259](https://github.com/blackbaud/skyux/issues/3259)) ([#3260](https://github.com/blackbaud/skyux/issues/3260)) ([0906495](https://github.com/blackbaud/skyux/commit/09064950cb1f686aa09c3a363e4f00c69144a67e))

## [11.46.1](https://github.com/blackbaud/skyux/compare/11.46.0...11.46.1) (2025-03-19)


### Bug Fixes

* **components/theme:** viewport space check ([#3259](https://github.com/blackbaud/skyux/issues/3259)) ([299c731](https://github.com/blackbaud/skyux/commit/299c7311e37c00ce96fdbc276fa50f1d1950e4c0))


## [12.0.0-alpha.13](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.12...12.0.0-alpha.13) (2025-03-18)


### ⚠ BREAKING CHANGES

* remove documentation.json files from component releases ([#3253](https://github.com/blackbaud/skyux/issues/3253))

### Features

* **components/ag-grid:** set background color for boxes and tiles ([#3247](https://github.com/blackbaud/skyux/issues/3247)) ([de75b7d](https://github.com/blackbaud/skyux/commit/de75b7dda71fc14e5a81e2cba78c26fed163e9ad))
* **components/lists:** add filter harnesses ([#3242](https://github.com/blackbaud/skyux/issues/3242)) ([#3251](https://github.com/blackbaud/skyux/issues/3251)) ([22f953f](https://github.com/blackbaud/skyux/commit/22f953fb3919eee0fecee6c430fd55f771b72e05))
* **components/modals:** confirm discarding changes when canceling modal using  directive ([#3246](https://github.com/blackbaud/skyux/issues/3246)) ([95a2162](https://github.com/blackbaud/skyux/commit/95a216230dc9dd36d191dc50ed045b5296553577))
* **components/packages:** add schematic to convert existing icons to new `iconName` ([#3256](https://github.com/blackbaud/skyux/issues/3256)) ([b509c7f](https://github.com/blackbaud/skyux/commit/b509c7fa7aa0437a67435b250325ce53bf5e8ea6))
* remove documentation.json files from component releases ([#3253](https://github.com/blackbaud/skyux/issues/3253)) ([2c38c32](https://github.com/blackbaud/skyux/commit/2c38c324c050255d1cc605f3f72f3c9e29a3d6d7))


### Bug Fixes

* **components/docs-tools:** add @skyux/packages/polyfills to StackBlitz launcher ([#3255](https://github.com/blackbaud/skyux/issues/3255)) ([384411a](https://github.com/blackbaud/skyux/commit/384411a1d7d529fdb5ef0e09bf863be2cdb29603))
* **components/docs-tools:** make `@skyux/manifest` a dependency, not a peer ([#3257](https://github.com/blackbaud/skyux/issues/3257)) ([7b03ac5](https://github.com/blackbaud/skyux/commit/7b03ac589cac6a80b3bbcea4df4c71c78484374a))

## [11.46.0](https://github.com/blackbaud/skyux/compare/11.45.1...11.46.0) (2025-03-17)


### Features

* **components/lists:** add filter harnesses ([#3242](https://github.com/blackbaud/skyux/issues/3242)) ([fc2cb47](https://github.com/blackbaud/skyux/commit/fc2cb47518c24961ecb821ae88ee799d9ae25ef9))
* **components/tabs:** add vertical tabs harness ([#3241](https://github.com/blackbaud/skyux/issues/3241)) ([d0d09ad](https://github.com/blackbaud/skyux/commit/d0d09adea1d8bd746ae76c7aca14c8f32b1e402f))


## [12.0.0-alpha.12](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.11...12.0.0-alpha.12) (2025-03-17)


### Features

* **components/icon:** remove inline styles from SVG sprite ([#3243](https://github.com/blackbaud/skyux/issues/3243)) ([ed1aac8](https://github.com/blackbaud/skyux/commit/ed1aac8ce7574dbdc7232381e7fef922fc8a596b))
* **components/layout:** add back to top harness ([#3193](https://github.com/blackbaud/skyux/issues/3193)) ([#3219](https://github.com/blackbaud/skyux/issues/3219)) ([a111916](https://github.com/blackbaud/skyux/commit/a1119163985463019588b30637eae01a8b35f9b3))
* **components/tabs:** add vertical tabs harness ([#3241](https://github.com/blackbaud/skyux/issues/3241)) ([#3244](https://github.com/blackbaud/skyux/issues/3244)) ([e0e0f22](https://github.com/blackbaud/skyux/commit/e0e0f2274f9c3ea1716b1922525da29c81d73a4d))


### Bug Fixes

* **components/docs-tools:** various adjustments to showcase and code example viewer components ([#3240](https://github.com/blackbaud/skyux/issues/3240)) ([09d67a6](https://github.com/blackbaud/skyux/commit/09d67a633f6837a95637eab782e5a0c8a9f14549))
* **components/theme:** viewport service should work with overlay elements ([#3195](https://github.com/blackbaud/skyux/issues/3195)) ([#3239](https://github.com/blackbaud/skyux/issues/3239)) ([c3a2729](https://github.com/blackbaud/skyux/commit/c3a2729eafcb5e07d97267f13be1b43069b883b1))

## [11.45.1](https://github.com/blackbaud/skyux/compare/11.45.0...11.45.1) (2025-03-12)


### Bug Fixes

* **components/theme:** viewport service should work with overlay elements ([#3195](https://github.com/blackbaud/skyux/issues/3195)) ([c025f70](https://github.com/blackbaud/skyux/commit/c025f70f8e9a688b8e91dbf388dc527ea9b60337))

## [12.0.0-alpha.11](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.10...12.0.0-alpha.11) (2025-03-12)


### Features

* **components/icon:** pull in updated icon manifest ([#3233](https://github.com/blackbaud/skyux/issues/3233)) ([4aad9ab](https://github.com/blackbaud/skyux/commit/4aad9ab189a5df5b27996ce83de8c1d3662e9753))

## [12.0.0-alpha.10](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.9...12.0.0-alpha.10) (2025-03-11)


### Features

* **components/icon:** update SVG icon positioning, convert all icons ([#3117](https://github.com/blackbaud/skyux/issues/3117)) ([92a8eb6](https://github.com/blackbaud/skyux/commit/92a8eb624ad6c4786d0088a289dc7fc9b5cde40e))
* **components/packages:** add schematic to set size input on existing icons ([#3227](https://github.com/blackbaud/skyux/issues/3227)) ([239b1e9](https://github.com/blackbaud/skyux/commit/239b1e9a4c9e434f49a47ef81d85342cc61ae4ac))
* **components/packages:** remove eslint comments for prefer-standalone-component rule ([#3230](https://github.com/blackbaud/skyux/issues/3230)) ([757c8fe](https://github.com/blackbaud/skyux/commit/757c8fe11a5332642166058bf950d86b3782c185))


### Bug Fixes

* **components/code-examples:** remove extra font class from repeater titles in code examples ([#3220](https://github.com/blackbaud/skyux/issues/3220)) ([43b0856](https://github.com/blackbaud/skyux/commit/43b085632ce7340bd2993e562d765d208c4b5296))

## [12.0.0-alpha.9](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.8...12.0.0-alpha.9) (2025-03-10)


### Features

* **components/code-examples:** add titles for all examples ([#3212](https://github.com/blackbaud/skyux/issues/3212)) ([c8f711d](https://github.com/blackbaud/skyux/commit/c8f711d6c253a1f10c9bc4fd3df3814504e773eb))
* **components/docs-tools:** add `ExampleHelpService` to code examples ([#3217](https://github.com/blackbaud/skyux/issues/3217)) ([29ffc6e](https://github.com/blackbaud/skyux/commit/29ffc6e4ddb3b676e05d59ceeebca545e0d42ad6))
* **components/lists:** add paging test harnesses ([#3185](https://github.com/blackbaud/skyux/issues/3185)) ([#3218](https://github.com/blackbaud/skyux/issues/3218)) ([8a3744a](https://github.com/blackbaud/skyux/commit/8a3744a6473f9800b783cd7778d019038578ec07))
* support Angular 19.2 ([#3202](https://github.com/blackbaud/skyux/issues/3202)) ([376b5ee](https://github.com/blackbaud/skyux/commit/376b5ee74d96142a6dab555bddeaddea091a4b99))


### Bug Fixes

* adjust `ng2-dragula` override ranges ([#3223](https://github.com/blackbaud/skyux/issues/3223)) ([4114d98](https://github.com/blackbaud/skyux/commit/4114d98cefa3836cf0ebbc75389b80ce8716e783))
* **components/ag-grid:** validator cell not updating status ([#3222](https://github.com/blackbaud/skyux/issues/3222)) ([#3224](https://github.com/blackbaud/skyux/issues/3224)) ([c6cdfe4](https://github.com/blackbaud/skyux/commit/c6cdfe4b9cf888e2a81c7886303b8f0f8d14b198))
* **components/code-examples:** provide example service to prevent timeouts ([#3214](https://github.com/blackbaud/skyux/issues/3214)) ([1b0babf](https://github.com/blackbaud/skyux/commit/1b0babf4356a847f516fd4d38fecfb194a6a1131))
* **components/packages:** fix test timeouts related to SSR ([#3215](https://github.com/blackbaud/skyux/issues/3215)) ([87802f9](https://github.com/blackbaud/skyux/commit/87802f94da90582a6b4bd3b33e26cba273162cb7))

## [11.45.0](https://github.com/blackbaud/skyux/compare/11.44.0...11.45.0) (2025-03-10)


### Features

* **components/layout:** add back to top harness ([#3193](https://github.com/blackbaud/skyux/issues/3193)) ([2106c43](https://github.com/blackbaud/skyux/commit/2106c43784bda76a4d5fe4c98d166ddd917a846a))
* **components/lists:** add paging test harnesses ([#3185](https://github.com/blackbaud/skyux/issues/3185)) ([de7f4ac](https://github.com/blackbaud/skyux/commit/de7f4ac59fa45d75e6e707a33b8dc193e9e35237))


### Bug Fixes

* **components/ag-grid:** validator cell not updating status ([#3222](https://github.com/blackbaud/skyux/issues/3222)) ([c062faa](https://github.com/blackbaud/skyux/commit/c062faa1cb225266266c494346a0beffa00cee70))
* **components/datetime:** show key date popover ([#3207](https://github.com/blackbaud/skyux/issues/3207)) ([9b0b1f3](https://github.com/blackbaud/skyux/commit/9b0b1f33036de27d9cf8cc06153db48067c7a2ee))

## [12.0.0-alpha.8](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.7...12.0.0-alpha.8) (2025-03-07)


### Features

* **components/docs-tools:** add category-tag, clipboard, code-highlight, heading-anchor, showcase, table of contents, and type definition components (internal use only) ([#3204](https://github.com/blackbaud/skyux/issues/3204)) ([505e8ac](https://github.com/blackbaud/skyux/commit/505e8ac1aa392e04da97fca55e3a48cdbf5ba878))
* **components/docs-tools:** add global stylesheet; demos in code examples application ([#3211](https://github.com/blackbaud/skyux/issues/3211)) ([aa0318a](https://github.com/blackbaud/skyux/commit/aa0318ad5c552e21779a157cdf9f134dc29a82fd))
* **components/manifest:** separate class properties and methods; validate docsIds; add package information; fix output for property accessors; add repo URLs to each type ([#3196](https://github.com/blackbaud/skyux/issues/3196)) ([c18e533](https://github.com/blackbaud/skyux/commit/c18e5336c9b8a5739ed937a80b53973169585dbf))


### Bug Fixes

* **components/datetime:** show key date popover ([#3207](https://github.com/blackbaud/skyux/issues/3207)) ([#3210](https://github.com/blackbaud/skyux/issues/3210)) ([3b5e8a4](https://github.com/blackbaud/skyux/commit/3b5e8a47592c46103dd5890d924989938ca157e8))

## [12.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.6...12.0.0-alpha.7) (2025-03-05)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** support AG Grid 33.0 ([#3121](https://github.com/blackbaud/skyux/issues/3121))

### Features

* **components/ag-grid:** support AG Grid 33.0 ([#3121](https://github.com/blackbaud/skyux/issues/3121)) ([65dcaeb](https://github.com/blackbaud/skyux/commit/65dcaebd294771be0cc65558fdcf32824926f138))
* **components/lookup:** country field displays hint text within the dropdown before a search is executed ([#3179](https://github.com/blackbaud/skyux/issues/3179)) ([9283bbf](https://github.com/blackbaud/skyux/commit/9283bbfb57fd187d4d5b1484255db28edff98d1b))
* **components/modals:** support `fit` layout in modal content ([#3181](https://github.com/blackbaud/skyux/issues/3181)) ([#3199](https://github.com/blackbaud/skyux/issues/3199)) ([8182967](https://github.com/blackbaud/skyux/commit/8182967320306b8bdd7971172d659c5d0b36a30e))


### Bug Fixes

* **components/ag-grid:** show validator changes for editable cell ([#3194](https://github.com/blackbaud/skyux/issues/3194)) ([#3200](https://github.com/blackbaud/skyux/issues/3200)) ([be11e05](https://github.com/blackbaud/skyux/commit/be11e0517b90151f870b15ecab6700c26614d9fc))
* **components/icon:** migrate harness types from @skyux/indicators/testing ([#3197](https://github.com/blackbaud/skyux/issues/3197)) ([3fe7edc](https://github.com/blackbaud/skyux/commit/3fe7edc282a190abc840ba7f1c97096d37c6b01f))
* **components/tabs:** puts focus on active tab in mobile view ([#3182](https://github.com/blackbaud/skyux/issues/3182)) ([#3190](https://github.com/blackbaud/skyux/issues/3190)) ([84babe9](https://github.com/blackbaud/skyux/commit/84babe9466889c7c491fe72294eec5c95642d5f9))

## [11.44.0](https://github.com/blackbaud/skyux/compare/11.43.1...11.44.0) (2025-03-05)


### Features

* **components/modals:** support `fit` layout in modal content ([#3181](https://github.com/blackbaud/skyux/issues/3181)) ([6098f64](https://github.com/blackbaud/skyux/commit/6098f64b5a11bcaf9b8bfa23ec6dd8cefbf05605))


### Bug Fixes

* **components/ag-grid:** show validator changes for editable cell ([#3194](https://github.com/blackbaud/skyux/issues/3194)) ([d33574a](https://github.com/blackbaud/skyux/commit/d33574a630db71ef0dbfd6f2e2a74201fcb5e492))

## [11.43.1](https://github.com/blackbaud/skyux/compare/11.43.0...11.43.1) (2025-02-28)


### Bug Fixes

* **components/tabs:** puts focus on active tab in mobile view ([#3182](https://github.com/blackbaud/skyux/issues/3182)) ([154f5b2](https://github.com/blackbaud/skyux/commit/154f5b25c48de646abcacfaa23b0684b7b098925))
* mark all harness `hostSelector` properties as "internal" ([#3180](https://github.com/blackbaud/skyux/issues/3180)) ([e9666c7](https://github.com/blackbaud/skyux/commit/e9666c797bb5101b3b0eba05518b1c5cd932c438))

## [12.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.5...12.0.0-alpha.6) (2025-02-26)


### ⚠ BREAKING CHANGES

* **components/help-inline:** remove TemplateRef return type on getPopoverContent ([#3176](https://github.com/blackbaud/skyux/issues/3176))

### Features

* **components/avatar:** tokenize avatar styles ([#3164](https://github.com/blackbaud/skyux/issues/3164)) ([b497851](https://github.com/blackbaud/skyux/commit/b49785195772d97e6ccf85180872dc374d5e16af))
* **components/help-inline:** remove TemplateRef return type on getPopoverContent ([#3176](https://github.com/blackbaud/skyux/issues/3176)) ([9e200ef](https://github.com/blackbaud/skyux/commit/9e200ef7b425433014c1c58be7094f91ed29195f))


### Bug Fixes

* **components/core:** remove live announcer message from DOM after a set duration ([#3178](https://github.com/blackbaud/skyux/issues/3178)) ([de695e1](https://github.com/blackbaud/skyux/commit/de695e1be4881b141edd36fb1045fab40a7a3a7d))
* mark all harness `hostSelector` properties as "internal" ([#3180](https://github.com/blackbaud/skyux/issues/3180)) ([#3183](https://github.com/blackbaud/skyux/issues/3183)) ([4f07e73](https://github.com/blackbaud/skyux/commit/4f07e734267d0c774ecbdd2aa509a814cdf53ce6))

## [12.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.4...12.0.0-alpha.5) (2025-02-20)


### ⚠ BREAKING CHANGES

* **components/lookup:** remove flag from country field input ([#3166](https://github.com/blackbaud/skyux/issues/3166)) ([f9a25be](https://github.com/blackbaud/skyux/commit/f9a25bea521495419317e7e9b4f8c61643316bf4))

### Features

* add code example viewer component (internal use only) ([#3155](https://github.com/blackbaud/skyux/issues/3155)) ([2b3a72e](https://github.com/blackbaud/skyux/commit/2b3a72ef9eb615c18a9a2f48ad9c303fee4f8500))
* **components/flyout:** add flyout test harness ([#3149](https://github.com/blackbaud/skyux/issues/3149)) ([#3171](https://github.com/blackbaud/skyux/issues/3171)) ([04ac8be](https://github.com/blackbaud/skyux/commit/04ac8be257fa9ef0784e42fbc5af3a0b7dbb57dc))
* **components/layout:** tokenize text expand styles ([#3161](https://github.com/blackbaud/skyux/issues/3161)) ([f9362cf](https://github.com/blackbaud/skyux/commit/f9362cfbe3139b8ddc1341cf31d1df8dd4c54680))
* **components/lookup:** lookup and country field input contents are selected automatically on focus ([#3167](https://github.com/blackbaud/skyux/issues/3167)) ([b7e3b85](https://github.com/blackbaud/skyux/commit/b7e3b85cac028170e18aa2aade8b38f80b8fa3aa))
* **components/lookup:** remove flag from country field input ([#3166](https://github.com/blackbaud/skyux/issues/3166)) ([f9a25be](https://github.com/blackbaud/skyux/commit/f9a25bea521495419317e7e9b4f8c61643316bf4))


### Bug Fixes

* **components/layout:** exclude controls text content when returning heading text for the box harness ([#3156](https://github.com/blackbaud/skyux/issues/3156)) ([ec018cd](https://github.com/blackbaud/skyux/commit/ec018cd51da808c147d910f9ac359cb06e9f2b17))
* **components/popovers:** fix sporadic dropdown menu misalignment ([#3153](https://github.com/blackbaud/skyux/issues/3153)) ([#3154](https://github.com/blackbaud/skyux/issues/3154)) ([3a889d2](https://github.com/blackbaud/skyux/commit/3a889d2da4cdf966205b31dec839cdbdd6d41fb6))
* **components/tabs:** vertical tabs keyboard operable in mobile view ([#3150](https://github.com/blackbaud/skyux/issues/3150)) ([#3151](https://github.com/blackbaud/skyux/issues/3151)) ([ec7abbb](https://github.com/blackbaud/skyux/commit/ec7abbb24e14f84582011bac136880cddfc16609))
* **components/theme:** set initial active status for viewport reserve space element ([#3168](https://github.com/blackbaud/skyux/issues/3168)) ([#3169](https://github.com/blackbaud/skyux/issues/3169)) ([b2cdda6](https://github.com/blackbaud/skyux/commit/b2cdda6789e527b5476f950c4379906d413b7057))
* **components/toast:** move harness files under `/toast` to match docs ([#3173](https://github.com/blackbaud/skyux/issues/3173)) ([#3174](https://github.com/blackbaud/skyux/issues/3174)) ([1e84b16](https://github.com/blackbaud/skyux/commit/1e84b16de3488f44169908db85a2e17a13e37356))
* use alias instead of property name for directive inputs in the manifest ([#3160](https://github.com/blackbaud/skyux/issues/3160)) ([#3162](https://github.com/blackbaud/skyux/issues/3162)) ([566e6bd](https://github.com/blackbaud/skyux/commit/566e6bd6adcde78ef683c31cbcd28feb0f092794))

## [11.43.0](https://github.com/blackbaud/skyux/compare/11.42.1...11.43.0) (2025-02-20)


### Features

* **components/flyout:** add flyout test harness ([#3149](https://github.com/blackbaud/skyux/issues/3149)) ([5827aef](https://github.com/blackbaud/skyux/commit/5827aef3ca22bedb3f91f6d163665c3bee7e4bdc))


### Bug Fixes

* **components/toast:** move harness files under `/toast` to match docs ([#3173](https://github.com/blackbaud/skyux/issues/3173)) ([d8797e9](https://github.com/blackbaud/skyux/commit/d8797e96c0213296679c77f43ff7f459c84a5ea8))

## [11.42.1](https://github.com/blackbaud/skyux/compare/11.42.0...11.42.1) (2025-02-19)


### Bug Fixes

* **components/theme:** set initial active status for viewport reserve space element ([#3168](https://github.com/blackbaud/skyux/issues/3168)) ([73f3056](https://github.com/blackbaud/skyux/commit/73f30561a80981bc641a976a6e3c7bfb18dd6f29))
* use alias instead of property name for directive inputs in the manifest ([#3160](https://github.com/blackbaud/skyux/issues/3160)) ([17374a9](https://github.com/blackbaud/skyux/commit/17374a90d317c9ec3325ee05892f38483df693d5))

## [11.42.0](https://github.com/blackbaud/skyux/compare/11.41.0...11.42.0) (2025-02-14)


### Features

* **components/toast:** add toast and toaster harness ([#3141](https://github.com/blackbaud/skyux/issues/3141)) ([6eae2c0](https://github.com/blackbaud/skyux/commit/6eae2c0c8291b7a8b1be372672f3465983b764a6))


### Bug Fixes

* **components/popovers:** fix sporadic dropdown menu misalignment ([#3153](https://github.com/blackbaud/skyux/issues/3153)) ([1d8c052](https://github.com/blackbaud/skyux/commit/1d8c052df55254694028595ed61a8a71ee9e272c))
* **components/tabs:** vertical tabs keyboard operable in mobile view ([#3150](https://github.com/blackbaud/skyux/issues/3150)) ([7f2111d](https://github.com/blackbaud/skyux/commit/7f2111d5542aef31d65b3d032b40234b0bd074dc))

## [12.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.3...12.0.0-alpha.4) (2025-02-13)


### Features

* **components/core:** add SkyViewkeeper support for SkyAppViewportService properties ([#3120](https://github.com/blackbaud/skyux/issues/3120)) ([#3143](https://github.com/blackbaud/skyux/issues/3143)) ([c266930](https://github.com/blackbaud/skyux/commit/c266930f2995026d4dbe1b75a3348f9ec5bc0053))
* **components/errors:** tokenize error styles ([#3123](https://github.com/blackbaud/skyux/issues/3123)) ([42888cf](https://github.com/blackbaud/skyux/commit/42888cfe6775edea1b36797e321edfc251337895))
* **components/flyout:** tokenize flyout styles ([#3098](https://github.com/blackbaud/skyux/issues/3098)) ([2866813](https://github.com/blackbaud/skyux/commit/2866813ddea6456e561b5ee9c5539d4685c7f840))
* **components/inline-form:** tokenize inline form styles ([#3116](https://github.com/blackbaud/skyux/issues/3116)) ([ec58102](https://github.com/blackbaud/skyux/commit/ec581023dc089425f344c6916de5fa4688559e6a))
* **components/layout:** add action button harness ([#3101](https://github.com/blackbaud/skyux/issues/3101)) ([#3113](https://github.com/blackbaud/skyux/issues/3113)) ([04dc4c1](https://github.com/blackbaud/skyux/commit/04dc4c1b6775d9e3e28f8ff0f4680c9ed1f446a9))
* **components/layout:** add harness for description list ([#3124](https://github.com/blackbaud/skyux/issues/3124)) ([#3125](https://github.com/blackbaud/skyux/issues/3125)) ([dae3191](https://github.com/blackbaud/skyux/commit/dae319123a2e1146f70641a15065712c0f3d373e))
* **components/layout:** tokenize inline delete styles ([#3111](https://github.com/blackbaud/skyux/issues/3111)) ([7c3407a](https://github.com/blackbaud/skyux/commit/7c3407afdc9285d845427c4853b7468f9e7c328d))
* **components/manifest:** add code example file contents (internal use only) ([#3122](https://github.com/blackbaud/skyux/issues/3122)) ([f86d464](https://github.com/blackbaud/skyux/commit/f86d4649afc98aebc6fffa08da0ffa17ca1efbb8))
* **components/pages:** add `sky-modal-link-list` component ([#3131](https://github.com/blackbaud/skyux/issues/3131)) ([#3132](https://github.com/blackbaud/skyux/issues/3132)) ([306f929](https://github.com/blackbaud/skyux/commit/306f929dce5f92dbdcf8ecbd250c4c6fd431ee81))
* **components/pages:** tokenize action hub styles ([#3109](https://github.com/blackbaud/skyux/issues/3109)) ([74b697c](https://github.com/blackbaud/skyux/commit/74b697c5b8942510aee3666ba38fde7323a12e9d))
* **components/popovers:** add custom trigger option to dropdown ([#3118](https://github.com/blackbaud/skyux/issues/3118)) ([#3126](https://github.com/blackbaud/skyux/issues/3126)) ([043b548](https://github.com/blackbaud/skyux/commit/043b548010189a03d86a271dac5065d2efc83471))
* **components/popovers:** add support for custom trigger buttons to dropdown harness ([#3129](https://github.com/blackbaud/skyux/issues/3129)) ([#3137](https://github.com/blackbaud/skyux/issues/3137)) ([86d699b](https://github.com/blackbaud/skyux/commit/86d699bce557020e3d432845f5a6cf3d724b46f1))
* **components/split-view:** tokenize split view styles ([#3119](https://github.com/blackbaud/skyux/issues/3119)) ([14adddd](https://github.com/blackbaud/skyux/commit/14addddc2dc726efe72335448c8b88ca57a738e4))
* **components/toast:** add toast and toaster harness ([#3141](https://github.com/blackbaud/skyux/issues/3141)) ([#3147](https://github.com/blackbaud/skyux/issues/3147)) ([02caf83](https://github.com/blackbaud/skyux/commit/02caf83be078812ae7158aeec6d42701f34e4248))


### Bug Fixes

* **components/datetime:** address flaky display behavior of key date tooltips ([#3128](https://github.com/blackbaud/skyux/issues/3128)) ([#3140](https://github.com/blackbaud/skyux/issues/3140)) ([3ea3a71](https://github.com/blackbaud/skyux/commit/3ea3a71602ae5671ea051c240fa554dabe52e12e))
* **components/manifest:** replace `@docsIncludeIds` with documentation.json files ([#3112](https://github.com/blackbaud/skyux/issues/3112)) ([ec60cba](https://github.com/blackbaud/skyux/commit/ec60cba50c25cd1f03ad05d62f50ecc414c0df92))
* **components/router:** skyHref should shut down when the application is destroyed ([#3134](https://github.com/blackbaud/skyux/issues/3134)) ([#3136](https://github.com/blackbaud/skyux/issues/3136)) ([b5e1689](https://github.com/blackbaud/skyux/commit/b5e1689257ba2bf74197a0ec61c7b0d870a4bd93))

## [11.41.0](https://github.com/blackbaud/skyux/compare/11.40.0...11.41.0) (2025-02-11)


### Features

* **components/core:** add SkyViewkeeper support for SkyAppViewportService properties ([#3120](https://github.com/blackbaud/skyux/issues/3120)) ([f994ff7](https://github.com/blackbaud/skyux/commit/f994ff75cb27c00a5cfdadad5c55aebabb001f8c))


### Bug Fixes

* **components/datetime:** address flaky display behavior of key date tooltips ([#3128](https://github.com/blackbaud/skyux/issues/3128)) ([bd94278](https://github.com/blackbaud/skyux/commit/bd942789232b3affeee8303190ee234aee7d27ef))

## [11.40.0](https://github.com/blackbaud/skyux/compare/11.39.0...11.40.0) (2025-02-10)


### Features

* **components/pages:** add `sky-modal-link-list` component ([#3131](https://github.com/blackbaud/skyux/issues/3131)) ([d54bb9c](https://github.com/blackbaud/skyux/commit/d54bb9cc556f53f92b1555b0526b3f8b10668154))
* **components/popovers:** add support for custom trigger buttons to dropdown harness ([#3129](https://github.com/blackbaud/skyux/issues/3129)) ([8ea599f](https://github.com/blackbaud/skyux/commit/8ea599ffcb804a88e336e5ed941678b24e6e6bf7))


### Bug Fixes

* **components/router:** skyHref should shut down when the application is destroyed ([#3134](https://github.com/blackbaud/skyux/issues/3134)) ([1dde88d](https://github.com/blackbaud/skyux/commit/1dde88dcfc9f932831ad0dbde797e51248ddadd2))

## [11.39.0](https://github.com/blackbaud/skyux/compare/11.38.1...11.39.0) (2025-02-07)


### Features

* **components/layout:** add action button harness ([#3101](https://github.com/blackbaud/skyux/issues/3101)) ([869c438](https://github.com/blackbaud/skyux/commit/869c43873fd1de008ad0c1fd385ed0393a6d5871))
* **components/layout:** add harness for description list ([#3124](https://github.com/blackbaud/skyux/issues/3124)) ([e23b4ba](https://github.com/blackbaud/skyux/commit/e23b4ba9001591b0962c30e2701e8b4ee71e71b5))
* **components/popovers:** add custom trigger option to dropdown ([#3118](https://github.com/blackbaud/skyux/issues/3118)) ([57b1488](https://github.com/blackbaud/skyux/commit/57b148867e0ef308d0c1b5700ae9b2278f6c23b0))

## [12.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.2...12.0.0-alpha.3) (2025-02-04)


### ⚠ BREAKING CHANGES

* **components/indicators:** remove forwarded exports from `@skyux/help-inline` and `@skyux/icon` ([#3069](https://github.com/blackbaud/skyux/issues/3069))
* **components/forms:** file attachment components now wait for system dialogs to close before handling files so that errors are read to screen readers appropriately ([#3073](https://github.com/blackbaud/skyux/issues/3073))

### Features

* add `@docsIncludeIds` to action bars, tree, autonumeric, avatar, colorpicker, core, datetime, errors, flyout, and forms packages ([#3074](https://github.com/blackbaud/skyux/issues/3074)) ([b5747b2](https://github.com/blackbaud/skyux/commit/b5747b22ff615d0b172a5fab0f653390d46e7890))
* add remaining `@docsIncludeIds` and validation steps ([#3076](https://github.com/blackbaud/skyux/issues/3076)) ([cb59851](https://github.com/blackbaud/skyux/commit/cb5985149dd13e40bb6bb6c4874a4551c36fb30d))
* **components/errors:** add error test harness ([#3082](https://github.com/blackbaud/skyux/issues/3082)) ([#3094](https://github.com/blackbaud/skyux/issues/3094)) ([4343e0a](https://github.com/blackbaud/skyux/commit/4343e0ab40e4cf9ddc694bceac49ba8af7dea1ef))
* **components/forms:** file attachment components now wait for system dialogs to close before handling files so that errors are read to screen readers appropriately ([#3073](https://github.com/blackbaud/skyux/issues/3073)) ([847c970](https://github.com/blackbaud/skyux/commit/847c970f1a4b796a66f346af478550f8db403991))
* **components/indicators:** remove forwarded exports from `@skyux/help-inline` and `@skyux/icon` ([#3069](https://github.com/blackbaud/skyux/issues/3069)) ([e2e3883](https://github.com/blackbaud/skyux/commit/e2e3883a07281a689beef3089f482c9693f2014d))
* **components/layout:** tokenize fluid grid styles ([#3090](https://github.com/blackbaud/skyux/issues/3090)) ([f7cf004](https://github.com/blackbaud/skyux/commit/f7cf004a56b72dbbc8173e8a0bad52e04cff0943))
* **components/tabs:** add harnesses for tab component ([#3064](https://github.com/blackbaud/skyux/issues/3064)) ([#3095](https://github.com/blackbaud/skyux/issues/3095)) ([37d2e90](https://github.com/blackbaud/skyux/commit/37d2e908a7cc24ca7d926f01dfeb88077c24f9b0))
* **components/tiles:** add test harnesses for tile and tile dashboard ([#3052](https://github.com/blackbaud/skyux/issues/3052)) ([#3066](https://github.com/blackbaud/skyux/issues/3066)) ([2019f56](https://github.com/blackbaud/skyux/commit/2019f56a157f71755e62b19cb1129a404e2d6bf1))
* create @skyux/code-examples NPM package (internal use only) ([#3091](https://github.com/blackbaud/skyux/issues/3091)) ([c0c9c48](https://github.com/blackbaud/skyux/commit/c0c9c48cd7c5383bba7fbb85dd2d1a48c77bfd9a))
* implement `@docsId` and `@docsIncludeIds` JSDoc tags to capture documentation relationships in the manifest ([#3063](https://github.com/blackbaud/skyux/issues/3063)) ([ba33999](https://github.com/blackbaud/skyux/commit/ba33999f1ed289192bcc9f7b29db94397240c001))
* **sdk/skyux-eslint:** add linting rule to detect the use of legacy icons ([#3061](https://github.com/blackbaud/skyux/issues/3061)) ([1abcf12](https://github.com/blackbaud/skyux/commit/1abcf121d473eaa9ff335f41dd84507a72ee4aab))


### Bug Fixes

* **components/action-bars:** summary action bar should stack with back to top ([#3096](https://github.com/blackbaud/skyux/issues/3096)) ([#3107](https://github.com/blackbaud/skyux/issues/3107)) ([cc9b793](https://github.com/blackbaud/skyux/commit/cc9b7932bdf385c59c8fadad1ff349e36cec4a6d))
* **components/ag-grid:** allow overriding grid min-height ([#3077](https://github.com/blackbaud/skyux/issues/3077)) ([#3088](https://github.com/blackbaud/skyux/issues/3088)) ([20670ca](https://github.com/blackbaud/skyux/commit/20670caea16dce312793523c78520a38ba605c5b))
* **components/ag-grid:** datepicker cell editor should handle refresh refocus ([#3056](https://github.com/blackbaud/skyux/issues/3056)) ([#3057](https://github.com/blackbaud/skyux/issues/3057)) ([fa878fe](https://github.com/blackbaud/skyux/commit/fa878fe7f9f663a1dcf061c3031d4ea5168b9704))
* **components/ag-grid:** refocus cell editors on api refresh ([#3087](https://github.com/blackbaud/skyux/issues/3087)) ([#3092](https://github.com/blackbaud/skyux/issues/3092)) ([c387ac2](https://github.com/blackbaud/skyux/commit/c387ac21cc0f6e0bd1a1603ab083dc8de1b105c2))
* **components/ag-grid:** row delete confirmation event handling ([#3078](https://github.com/blackbaud/skyux/issues/3078)) ([#3089](https://github.com/blackbaud/skyux/issues/3089)) ([b9372f1](https://github.com/blackbaud/skyux/commit/b9372f1f1da15cce920058c3c3f7809e170ef04c))
* **components/datetime:** add missing harness exports  ([#3079](https://github.com/blackbaud/skyux/issues/3079)) ([#3080](https://github.com/blackbaud/skyux/issues/3080)) ([6d30585](https://github.com/blackbaud/skyux/commit/6d30585f12256feac2eb8a67b1bcada0fa927bd6))
* **components/forms:** ensure form error always has `errorName` attribute for test harnesses ([#3071](https://github.com/blackbaud/skyux/issues/3071)) ([#3072](https://github.com/blackbaud/skyux/issues/3072)) ([da19379](https://github.com/blackbaud/skyux/commit/da19379c9cbd6e4b2064fe276973b3fbc1b2503b))
* **components/lists:** mark repeater item `reorderable` property as internal as a consumer setting this property has no affect ([#3106](https://github.com/blackbaud/skyux/issues/3106)) ([#3108](https://github.com/blackbaud/skyux/issues/3108)) ([ec89181](https://github.com/blackbaud/skyux/commit/ec8918121c90d4d5d808705398cfe4a433f04322))
* **components/text-editor:** allow initializing as disabled ([#3099](https://github.com/blackbaud/skyux/issues/3099)) ([#3102](https://github.com/blackbaud/skyux/issues/3102)) ([b4b55db](https://github.com/blackbaud/skyux/commit/b4b55db95338f8367867bed9ca8484806f377ec4))
* **components/text-editor:** value initializing for multiple text-editors ([#3067](https://github.com/blackbaud/skyux/issues/3067)) ([#3070](https://github.com/blackbaud/skyux/issues/3070)) ([b0b3533](https://github.com/blackbaud/skyux/commit/b0b35339b0e3c0145c74c42c2e5a2644cdfe0f3c))
* **components/toast:** toasts read to assistive technology on initial rendering ([#3104](https://github.com/blackbaud/skyux/issues/3104)) ([#3105](https://github.com/blackbaud/skyux/issues/3105)) ([a115bd8](https://github.com/blackbaud/skyux/commit/a115bd8ae32c3193b2fae9a4a5e922b4fcbb01dc))


### Deprecations

* deprecated action button icon `iconType` input and checkbox and radio button `icon` inputs in favor of new `iconName` input which utilizes SVG icons ([#3062](https://github.com/blackbaud/skyux/issues/3062)) ([567f922](https://github.com/blackbaud/skyux/commit/567f922f75a6f7943bc7a0100060f47de0b73ef8))

## [11.38.1](https://github.com/blackbaud/skyux/compare/11.38.0...11.38.1) (2025-02-04)


### Bug Fixes

* **components/action-bars:** summary action bar should stack with back to top ([#3096](https://github.com/blackbaud/skyux/issues/3096)) ([b548d97](https://github.com/blackbaud/skyux/commit/b548d97cbc0c0225b1dd35aa21e774cfbc642c1b))
* **components/lists:** mark repeater item `reorderable` property as internal as a consumer setting this property has no affect ([#3106](https://github.com/blackbaud/skyux/issues/3106)) ([2025b63](https://github.com/blackbaud/skyux/commit/2025b638b247d9b9ef8cd71ae2e20f0df2d07053))
* **components/text-editor:** allow initializing as disabled ([#3099](https://github.com/blackbaud/skyux/issues/3099)) ([794a6fc](https://github.com/blackbaud/skyux/commit/794a6fcf36c3d9b6137b9477301f7f815144d13d))
* **components/toast:** toasts read to assistive technology on initial rendering ([#3104](https://github.com/blackbaud/skyux/issues/3104)) ([39fe390](https://github.com/blackbaud/skyux/commit/39fe390effd32a2b8974493c4969849d72ddd96f))

## [11.38.0](https://github.com/blackbaud/skyux/compare/11.37.0...11.38.0) (2025-02-03)


### Features

* **components/errors:** add error test harness ([#3082](https://github.com/blackbaud/skyux/issues/3082)) ([d5e961d](https://github.com/blackbaud/skyux/commit/d5e961d3c68b1eeabd91c0e384f44a616633f4f2))
* **components/tabs:** add harnesses for tab component ([#3064](https://github.com/blackbaud/skyux/issues/3064)) ([2f84106](https://github.com/blackbaud/skyux/commit/2f84106961e2af8eddf632ac7f798fcf8aadc220))


### Bug Fixes

* **components/ag-grid:** allow overriding grid min-height ([#3077](https://github.com/blackbaud/skyux/issues/3077)) ([b9b6c7d](https://github.com/blackbaud/skyux/commit/b9b6c7d1f42fd73b4ae4d58f8f6f4632d96e58d3))
* **components/ag-grid:** refocus cell editors on api refresh ([#3087](https://github.com/blackbaud/skyux/issues/3087)) ([f98c2f7](https://github.com/blackbaud/skyux/commit/f98c2f7c6ce1c175a7a9f3a21d5089abb95611d7))
* **components/ag-grid:** row delete confirmation event handling ([#3078](https://github.com/blackbaud/skyux/issues/3078)) ([9761f52](https://github.com/blackbaud/skyux/commit/9761f52f54934ed442dc16b94a936684752a865a))
* **components/datetime:** add missing harness exports  ([#3079](https://github.com/blackbaud/skyux/issues/3079)) ([3379fc8](https://github.com/blackbaud/skyux/commit/3379fc833b6fcf2b2d1ebe948fd279c8271f4870))

## [11.37.0](https://github.com/blackbaud/skyux/compare/11.36.2...11.37.0) (2025-01-28)


### Features

* **components/tiles:** add test harnesses for tile and tile dashboard ([#3052](https://github.com/blackbaud/skyux/issues/3052)) ([dd47e23](https://github.com/blackbaud/skyux/commit/dd47e232ad053eec1dd7a3375e9213aef40de9ca))


### Bug Fixes

* **components/forms:** ensure form error always has `errorName` attribute for test harnesses ([#3071](https://github.com/blackbaud/skyux/issues/3071)) ([46c1e63](https://github.com/blackbaud/skyux/commit/46c1e63b811c1906017ea61249fd02bd93b811cc))
* **components/text-editor:** value initializing for multiple text-editors ([#3067](https://github.com/blackbaud/skyux/issues/3067)) ([252b0b7](https://github.com/blackbaud/skyux/commit/252b0b7f0155367df2549e6d82e076dadf1cd95f))

## [11.36.2](https://github.com/blackbaud/skyux/compare/11.36.1...11.36.2) (2025-01-27)


### Bug Fixes

* **components/ag-grid:** datepicker cell editor should handle refresh refocus ([#3056](https://github.com/blackbaud/skyux/issues/3056)) ([a97c246](https://github.com/blackbaud/skyux/commit/a97c246abd14e3af69e8db3e3dba8de8fdbe092c))

## [12.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.1...12.0.0-alpha.2) (2025-01-23)


### Bug Fixes

* **components/packages:** remove v11 `ag-grid` schematic ([#3053](https://github.com/blackbaud/skyux/issues/3053)) ([0a5f852](https://github.com/blackbaud/skyux/commit/0a5f852be0b09e9866c105b9c4369e0c4f05ad0c))

## [12.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/12.0.0-alpha.0...12.0.0-alpha.1) (2025-01-22)


### Features

* add support for `google-libphonenumber@3.2.40` and `intl-tel-input@25.2.1` ([#3002](https://github.com/blackbaud/skyux/issues/3002)) ([7e5a67e](https://github.com/blackbaud/skyux/commit/7e5a67e2afb7f41b54c292cf84895e16a2547e7d))
* **components/action-bars:** tokenize summary action bar styles ([#3040](https://github.com/blackbaud/skyux/issues/3040)) ([db667a9](https://github.com/blackbaud/skyux/commit/db667a9dd2d1f0532e9385530f0af920832d4522))
* **components/forms:** file drop add control value accessor ([#2968](https://github.com/blackbaud/skyux/issues/2968)) ([#3024](https://github.com/blackbaud/skyux/issues/3024)) ([27cffa8](https://github.com/blackbaud/skyux/commit/27cffa8a1b821a120d461e6734a1f8a76f978e56))
* **components/forms:** file drop harness ([#3029](https://github.com/blackbaud/skyux/issues/3029)) ([#3039](https://github.com/blackbaud/skyux/issues/3039)) ([b5c37ad](https://github.com/blackbaud/skyux/commit/b5c37adfec07952b3a7ca2de56afb14b74961bd1))
* **components/layout:** add harnesses for toolbar ([#3001](https://github.com/blackbaud/skyux/issues/3001)) ([#3020](https://github.com/blackbaud/skyux/issues/3020)) ([fd7a5ae](https://github.com/blackbaud/skyux/commit/fd7a5ae5916e2269f1c14277ae77f772063e529f))
* **components/layout:** tokenize description list styles ([#3043](https://github.com/blackbaud/skyux/issues/3043)) ([4213dac](https://github.com/blackbaud/skyux/commit/4213dac7a1739878a30e7ae3b4d91732fdbfe452))
* **components/lists:** tokenize filter styles ([#3019](https://github.com/blackbaud/skyux/issues/3019)) ([25f180e](https://github.com/blackbaud/skyux/commit/25f180ebfd78599d7a5dcc5600069dd39591dc41))
* **components/pages:** create testing harness for action hub ([#2962](https://github.com/blackbaud/skyux/issues/2962)) ([#3007](https://github.com/blackbaud/skyux/issues/3007)) ([08fe7e9](https://github.com/blackbaud/skyux/commit/08fe7e904e247640b0717be66c41e05d68d38b59))
* **components/pages:** tokenize page, page header, link lists ([#3030](https://github.com/blackbaud/skyux/issues/3030)) ([9de9521](https://github.com/blackbaud/skyux/commit/9de95213ce499091aff37dc1c4916d938ed24fa3))
* **components/tabs:** tokenize sectioned form styles ([#3033](https://github.com/blackbaud/skyux/issues/3033)) ([650282b](https://github.com/blackbaud/skyux/commit/650282b436e5962c6e82fa30dd5d330d0c82633a))
* **components/tabs:** tokenize vertical tabset styles ([#3015](https://github.com/blackbaud/skyux/issues/3015)) ([b06bdcb](https://github.com/blackbaud/skyux/commit/b06bdcbe8c6a4afad0202f2bb1ca3a5215466ba4))
* update `@skyux/icons` to 7.10.0 ([#3008](https://github.com/blackbaud/skyux/issues/3008)) ([#3012](https://github.com/blackbaud/skyux/issues/3012)) ([c29346f](https://github.com/blackbaud/skyux/commit/c29346f3b201f688ae2469e9eee7621c762da8f5))


### Bug Fixes

* **components/action-bars:** account for left nav in summary action bar position ([#3028](https://github.com/blackbaud/skyux/issues/3028)) ([#3032](https://github.com/blackbaud/skyux/issues/3032)) ([2f8a240](https://github.com/blackbaud/skyux/commit/2f8a240aed6aad8ab66bd1573d8e9b03d696d787))
* **components/ag-grid:** handle focus for adjacent editor cells ([#2993](https://github.com/blackbaud/skyux/issues/2993)) ([#3005](https://github.com/blackbaud/skyux/issues/3005)) ([84e9603](https://github.com/blackbaud/skyux/commit/84e9603c4bf39897333452852c35a0140bd10b37))
* **components/ag-grid:** header should have readable text ([#3037](https://github.com/blackbaud/skyux/issues/3037)) ([#3041](https://github.com/blackbaud/skyux/issues/3041)) ([e933fce](https://github.com/blackbaud/skyux/commit/e933fce3723e393046add8dad413f1870d028bd6))
* **components/autonumeric:** support negativeBracketsTypeOnBlur option ([#3049](https://github.com/blackbaud/skyux/issues/3049)) ([#3050](https://github.com/blackbaud/skyux/issues/3050)) ([6116a0f](https://github.com/blackbaud/skyux/commit/6116a0f84b734ba5d5c3c8583f56909a95aae5c5))
* **components/lists:** update filter visual tests ([#3010](https://github.com/blackbaud/skyux/issues/3010)) ([ef503a3](https://github.com/blackbaud/skyux/commit/ef503a3ba166733026c627040001bf0caebf57e3))
* **components/modals:** make modal footer error message focusable ([#3026](https://github.com/blackbaud/skyux/issues/3026)) ([#3027](https://github.com/blackbaud/skyux/issues/3027)) ([1ec60d1](https://github.com/blackbaud/skyux/commit/1ec60d1e78f7396cb492dfb3d08c07a207596c40))
* **components/pages:** export `SkyNeedsAttentionItemHarness` for testing ([#3046](https://github.com/blackbaud/skyux/issues/3046)) ([#3047](https://github.com/blackbaud/skyux/issues/3047)) ([22f24a4](https://github.com/blackbaud/skyux/commit/22f24a4e2b77c416c26c7f5fb16985e9da0d7046))
* **components/pages:** hide blocks with hidden `[skyHref]` links ([#3014](https://github.com/blackbaud/skyux/issues/3014)) ([#3017](https://github.com/blackbaud/skyux/issues/3017)) ([8c11c78](https://github.com/blackbaud/skyux/commit/8c11c7867eb9b414e1f040b43726787e75758a38))

## [11.36.1](https://github.com/blackbaud/skyux/compare/11.36.0...11.36.1) (2025-01-22)


### Bug Fixes

* **components/autonumeric:** support negativeBracketsTypeOnBlur option ([#3049](https://github.com/blackbaud/skyux/issues/3049)) ([7baecf7](https://github.com/blackbaud/skyux/commit/7baecf7dbb7d67958761627fdd35a7901b523b33))
* **components/pages:** export `SkyNeedsAttentionItemHarness` for testing ([#3046](https://github.com/blackbaud/skyux/issues/3046)) ([d46eba5](https://github.com/blackbaud/skyux/commit/d46eba500605cff2fcb810d5cb5bd260dca5e9a7))

## [11.36.0](https://github.com/blackbaud/skyux/compare/11.35.0...11.36.0) (2025-01-16)


### Features

* **components/forms:** file drop harness ([#3029](https://github.com/blackbaud/skyux/issues/3029)) ([e0c5c22](https://github.com/blackbaud/skyux/commit/e0c5c22a6199d1980ebba33ae6a9899072b6602e))


### Bug Fixes

* **components/ag-grid:** header should have readable text ([#3037](https://github.com/blackbaud/skyux/issues/3037)) ([1918e12](https://github.com/blackbaud/skyux/commit/1918e121aa3a497cbd546f7efaa8f30484e0d7aa))

## [11.35.0](https://github.com/blackbaud/skyux/compare/11.34.0...11.35.0) (2025-01-15)


### Features

* **components/forms:** file drop add control value accessor ([#2968](https://github.com/blackbaud/skyux/issues/2968)) ([b5ce498](https://github.com/blackbaud/skyux/commit/b5ce498cd922ef56062ef3854012a1e684a3987b))


### Bug Fixes

* **components/action-bars:** account for left nav in summary action bar position ([#3028](https://github.com/blackbaud/skyux/issues/3028)) ([6b88cd2](https://github.com/blackbaud/skyux/commit/6b88cd278aa0d746f3c4e7718b8b4157b4ecfb00))
* **components/modals:** make modal footer error message focusable ([#3026](https://github.com/blackbaud/skyux/issues/3026)) ([4a98739](https://github.com/blackbaud/skyux/commit/4a98739298b88b81f15616d351ef079d7c28bf4d))

## [11.34.0](https://github.com/blackbaud/skyux/compare/11.33.0...11.34.0) (2025-01-13)


### Features

* **components/layout:** add harnesses for toolbar ([#3001](https://github.com/blackbaud/skyux/issues/3001)) ([68aee0d](https://github.com/blackbaud/skyux/commit/68aee0d3c9f60b475edf6e6e632bffe0ed0bdc37))


### Bug Fixes

* **components/pages:** hide blocks with hidden `[skyHref]` links ([#3014](https://github.com/blackbaud/skyux/issues/3014)) ([e1bee8b](https://github.com/blackbaud/skyux/commit/e1bee8b4a21f87a323be4c15572ca9011e8a1541))

## [11.33.0](https://github.com/blackbaud/skyux/compare/11.32.0...11.33.0) (2025-01-10)


### Features

* **components/pages:** create testing harness for action hub ([#2962](https://github.com/blackbaud/skyux/issues/2962)) ([736e0a3](https://github.com/blackbaud/skyux/commit/736e0a30bf2f511fda4e3467e6186e1984c41997))
* update `@skyux/icons` to 7.10.0 ([#3008](https://github.com/blackbaud/skyux/issues/3008)) ([fc355a3](https://github.com/blackbaud/skyux/commit/fc355a3aa3be7669b33826a591b5914ddc8eb98c))


### Bug Fixes

* **components/ag-grid:** handle focus for adjacent editor cells ([#2993](https://github.com/blackbaud/skyux/issues/2993)) ([c5d3171](https://github.com/blackbaud/skyux/commit/c5d31714fb40a6c55e46f79aa267f172f5d743a6))

## [11.32.0](https://github.com/blackbaud/skyux/compare/11.31.0...11.32.0) (2025-01-08)


### Features

* **components/forms:** add method to `SkyFormErrorHarness` to get error text ([#2992](https://github.com/blackbaud/skyux/issues/2992)) ([#2994](https://github.com/blackbaud/skyux/issues/2994)) ([65aa2e8](https://github.com/blackbaud/skyux/commit/65aa2e8eda1d5f58d6156080f5c46dddeb8a19db))
* **components/layout:** tokenize toolbar component ([#2980](https://github.com/blackbaud/skyux/issues/2980)) ([3c04ba0](https://github.com/blackbaud/skyux/commit/3c04ba0e105c6c50f917b85746efee7fab9e5e21))

## [10.44.3](https://github.com/blackbaud/skyux/compare/10.44.2...10.44.3) (2025-01-08)


### Bug Fixes

* **components/text-editor:** update package dependencies ([#2995](https://github.com/blackbaud/skyux/issues/2995)) ([418412b](https://github.com/blackbaud/skyux/commit/418412b3ca8b06dabd5b82c9443f11c0eafed647))
* update e2e workflow ([#2996](https://github.com/blackbaud/skyux/issues/2996)) ([e8f47e8](https://github.com/blackbaud/skyux/commit/e8f47e82c4b25c04117e1b4409433f83723e5c45))

## [12.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/11.30.1...12.0.0-alpha.0) (2025-01-08)


### ⚠ BREAKING CHANGES

* add support for Angular 19 ([#2969](https://github.com/blackbaud/skyux/issues/2969))

### Features

* add support for Angular 19 ([#2969](https://github.com/blackbaud/skyux/issues/2969)) ([91a91d9](https://github.com/blackbaud/skyux/commit/91a91d97b860cf88ee526a1a0a00adc178b6f53a))
* **components/layout:** remove extra space from view actions ([#2974](https://github.com/blackbaud/skyux/issues/2974)) ([#2975](https://github.com/blackbaud/skyux/issues/2975)) ([4d03262](https://github.com/blackbaud/skyux/commit/4d03262151cd22eafc055b3a2ff652871204eec2))
* **components/layout:** tokenize toolbar component ([#2980](https://github.com/blackbaud/skyux/issues/2980)) ([#2987](https://github.com/blackbaud/skyux/issues/2987)) ([12f36ca](https://github.com/blackbaud/skyux/commit/12f36ca5005aeea32884ce758aa572a77bde85aa))
* **components/packages:** remove old schematics; move some to v12 ([#2990](https://github.com/blackbaud/skyux/issues/2990)) ([3eb0eac](https://github.com/blackbaud/skyux/commit/3eb0eac9e0ac761ea9476b91dafcd2ec9bb36581))


### Bug Fixes

* update `@skyux/dev-infra-private` to `10.0.0-alpha.18` to address issues with documentation generation ([#2971](https://github.com/blackbaud/skyux/issues/2971)) ([#2972](https://github.com/blackbaud/skyux/issues/2972)) ([cda1cc6](https://github.com/blackbaud/skyux/commit/cda1cc69808023aa4dea1c7119103a0ce9fdd7bf))


### Deprecations

* **components/layout:** mark all definition list components as deprecated; use `SkyDescriptionListModule` instead ([#2970](https://github.com/blackbaud/skyux/issues/2970)) ([3ebe2df](https://github.com/blackbaud/skyux/commit/3ebe2dfcd7a4411a4a44ffc6dd72ba14b665e2b0))

## [11.31.0](https://github.com/blackbaud/skyux/compare/11.30.1...11.31.0) (2025-01-07)


### Features

* **components/layout:** remove extra space from view actions ([#2974](https://github.com/blackbaud/skyux/issues/2974)) ([412a8e4](https://github.com/blackbaud/skyux/commit/412a8e4b9ec9253432af7123dbcc8823fc95df3c))


### Bug Fixes

* update `@skyux/dev-infra-private` to `10.0.0-alpha.18` to address issues with documentation generation ([#2971](https://github.com/blackbaud/skyux/issues/2971)) ([efc00ee](https://github.com/blackbaud/skyux/commit/efc00eedd950b7f5201c18c5474f1cc415432e83))

## [11.30.1](https://github.com/blackbaud/skyux/compare/11.30.0...11.30.1) (2024-12-20)


### Bug Fixes

* **components/datetime:** date range picker code example imports `SkyDatepickerModule` ([#2958](https://github.com/blackbaud/skyux/issues/2958)) ([0b60c6d](https://github.com/blackbaud/skyux/commit/0b60c6d6cff5709306834cbc746576705c612102))
* **components/forms:** styles do not output build warnings when utlizing checkboxes or radio buttons ([#2957](https://github.com/blackbaud/skyux/issues/2957)) ([17304d0](https://github.com/blackbaud/skyux/commit/17304d0ce39e696c3233c4a5d2f8a3a9b0a9f6f9))
* **components/tabs:** remove tabset overflow when collapsed ([#2955](https://github.com/blackbaud/skyux/issues/2955)) ([21fa666](https://github.com/blackbaud/skyux/commit/21fa6663f1e8a4ac19e4169d232fb96cef324b11))

## [11.30.0](https://github.com/blackbaud/skyux/compare/11.29.0...11.30.0) (2024-12-19)


### Features

* **sdk/skyux-eslint:** add `no-deprecated-classnames` rule ([#2953](https://github.com/blackbaud/skyux/issues/2953)) ([5ca8de6](https://github.com/blackbaud/skyux/commit/5ca8de696aa3bc36890ed0ce8500ee8febbb5934))
* **sdk/skyux-eslint:** add `no-radio-group-with-nested-list` rule ([#2951](https://github.com/blackbaud/skyux/issues/2951)) ([7f34a3f](https://github.com/blackbaud/skyux/commit/7f34a3f18a72ff46438a1cbeb04dfb34b2e5b6ad))


### Bug Fixes

* **components/text-editor:** update `dompurify` to address a security vulnerability ([#2954](https://github.com/blackbaud/skyux/issues/2954)) ([3b4e7ad](https://github.com/blackbaud/skyux/commit/3b4e7ad020b75f7eed9efa6c415929503542e0aa))

## [11.29.0](https://github.com/blackbaud/skyux/compare/11.28.0...11.29.0) (2024-12-16)


### Features

* **components/datetime:** add `shortDescription$` observable for date range calculators ([#2948](https://github.com/blackbaud/skyux/issues/2948)) ([66e7502](https://github.com/blackbaud/skyux/commit/66e7502d2d893cd3a849ac935637b8396bd0016e))

## [11.28.0](https://github.com/blackbaud/skyux/compare/11.27.0...11.28.0) (2024-12-13)


### Features

* **components/forms:** add `provideSkyFileAttachmentTesting` to aid in file attachment unit tests (internal) ([#2941](https://github.com/blackbaud/skyux/issues/2941)) ([c9cbe06](https://github.com/blackbaud/skyux/commit/c9cbe06d6480a7cfa941ea0d625db674b89ec671))
* **components/forms:** file attachment harness ([#2930](https://github.com/blackbaud/skyux/issues/2930)) ([147498a](https://github.com/blackbaud/skyux/commit/147498aa93f47079aebb4ced477231c0807f850e))
* **components/layout:** add text expand harnesses ([#2937](https://github.com/blackbaud/skyux/issues/2937)) ([a999545](https://github.com/blackbaud/skyux/commit/a999545085ade8d2c609681bec9fa1364f301123))


### Bug Fixes

* **components/datetime:** date range picker emits touched status when focus leaves composite control ([#2947](https://github.com/blackbaud/skyux/issues/2947)) ([3b84077](https://github.com/blackbaud/skyux/commit/3b840776952ed7416c9d1eda679faf6bdad24307))
* **components/layout:** deprecation error for box header component lists correct component ([#2945](https://github.com/blackbaud/skyux/issues/2945)) ([e89f7a6](https://github.com/blackbaud/skyux/commit/e89f7a6656559953ec1276a32ac4f209587eb4eb))
* **components/lookup:** lookup library test harnesses properly denote deprecated functions and internally do not use deprecated functions ([#2943](https://github.com/blackbaud/skyux/issues/2943)) ([f786095](https://github.com/blackbaud/skyux/commit/f7860954ff9c17bfa5690d9afaf5abb60c0c3547))
* **components/modals:** modal host sets initial modal focus to avoid race condition ([#2944](https://github.com/blackbaud/skyux/issues/2944)) ([dfdd548](https://github.com/blackbaud/skyux/commit/dfdd548fb0f73b708649bdab926ac6ac93049601))
* enable `@typescript-eslint/no-floating-promises` rule to address several un-awaited promises ([#2939](https://github.com/blackbaud/skyux/issues/2939)) ([58a248b](https://github.com/blackbaud/skyux/commit/58a248b80f9295bbd10b0f568d8c5113a450dd02))
* **sdk/skyux-eslint:** remove duplicate rules ([#2942](https://github.com/blackbaud/skyux/issues/2942)) ([b257a25](https://github.com/blackbaud/skyux/commit/b257a2589f345ca05dd418614d5c0200234f268f))

## [11.27.0](https://github.com/blackbaud/skyux/compare/11.26.0...11.27.0) (2024-12-09)


### Features

* **components/datetime:** add fuzzy datepicker input harness ([#2932](https://github.com/blackbaud/skyux/issues/2932)) ([af37c65](https://github.com/blackbaud/skyux/commit/af37c653fb505b87da2616c7b945aa5ae38b419f))
* **components/forms:** tokenize file drop styles ([#2935](https://github.com/blackbaud/skyux/issues/2935)) ([97c7b5b](https://github.com/blackbaud/skyux/commit/97c7b5b20b64235a46e22ecee1f294cf3c08a9f1))
* **components/split-view:** add harnesses for split view ([#2926](https://github.com/blackbaud/skyux/issues/2926)) ([08bc69a](https://github.com/blackbaud/skyux/commit/08bc69ab5b83152e1068a5733f0109ed9f1f3a60))
* **components/text-editor:** tokenize text editor styles ([#2936](https://github.com/blackbaud/skyux/issues/2936)) ([1402c1c](https://github.com/blackbaud/skyux/commit/1402c1ccd5236d463731f3ff78cde359a404f1b9))


### Bug Fixes

* bump dependency versions ([#2934](https://github.com/blackbaud/skyux/issues/2934)) ([f01b90e](https://github.com/blackbaud/skyux/commit/f01b90e0ba7d3c486a289f1cb550089437898f56))
* **components/datetime:** fix date range picker harness to assert start date visible when setting values ([#2938](https://github.com/blackbaud/skyux/issues/2938)) ([6868ca9](https://github.com/blackbaud/skyux/commit/6868ca956bf47148f2c63bb8ad8c455a506f82eb))

## [11.26.0](https://github.com/blackbaud/skyux/compare/11.25.0...11.26.0) (2024-12-05)


### Features

* **components/colorpicker:** tokenize colorpicker styles ([#2924](https://github.com/blackbaud/skyux/issues/2924)) ([6722996](https://github.com/blackbaud/skyux/commit/6722996168c93bf2fb348f3d74eb327953420cf5))


### Bug Fixes

* **components/ag-grid:** handle focus for adjacent lookup cells ([#2929](https://github.com/blackbaud/skyux/issues/2929)) ([fcb0d69](https://github.com/blackbaud/skyux/commit/fcb0d696844424a6f4125b71fb13acaa6e1bc578))

## [11.25.0](https://github.com/blackbaud/skyux/compare/11.24.0...11.25.0) (2024-12-04)


### Features

* add `@skyux/manifest` ([#2920](https://github.com/blackbaud/skyux/issues/2920)) ([054ffcd](https://github.com/blackbaud/skyux/commit/054ffcd252d81934c1f4817b71844e6e865f7e51))
* **components/datetime:** add methods to the date-range-picker harness to get the selected calculator, and the start and end date values ([#2925](https://github.com/blackbaud/skyux/issues/2925)) ([5114b28](https://github.com/blackbaud/skyux/commit/5114b28efb96e69a2837f149d2b26587918f12d5))
* **components/forms:** tokenize single file attachment styles ([#2927](https://github.com/blackbaud/skyux/issues/2927)) ([98fab62](https://github.com/blackbaud/skyux/commit/98fab62323f42fb91b2849f055fb2d6bb1874099))

## [11.24.0](https://github.com/blackbaud/skyux/compare/11.23.0...11.24.0) (2024-11-25)


### Features

* **components/ag-grid:** add right aligned column type ([#2917](https://github.com/blackbaud/skyux/issues/2917)) ([1a874d6](https://github.com/blackbaud/skyux/commit/1a874d6e9c432323afc9c76d186a66daa69e6308))
* **components/phone-field:** tokenize phone field styles ([#2918](https://github.com/blackbaud/skyux/issues/2918)) ([d029b55](https://github.com/blackbaud/skyux/commit/d029b55df738b7c339a4332e82a9c01d8aa93d27))

## [11.23.0](https://github.com/blackbaud/skyux/compare/11.22.0...11.23.0) (2024-11-20)


### Features

* add code examples for help key ([#2903](https://github.com/blackbaud/skyux/issues/2903)) ([a9bacda](https://github.com/blackbaud/skyux/commit/a9bacdacbf2ceb0585f64cfdf0e176cfda7c5e5e))
* **components/datetime:** tokenize timepicker styles ([#2911](https://github.com/blackbaud/skyux/issues/2911)) ([957b7d6](https://github.com/blackbaud/skyux/commit/957b7d67675579d6e3c330e07859cffaba996704))
* **components/lookup:** tokenize country field styles ([#2914](https://github.com/blackbaud/skyux/issues/2914)) ([51808ee](https://github.com/blackbaud/skyux/commit/51808ee8762aa3675ca4112106d24ec05f254a9b))
* **components/lookup:** tokenize lookup styles ([#2913](https://github.com/blackbaud/skyux/issues/2913)) ([3236e6e](https://github.com/blackbaud/skyux/commit/3236e6e543c5c97b0e332a4e446f64c7b9a03ac2))


### Bug Fixes

* **components/datetime:** date range picker visually invalid on custom errors ([#2910](https://github.com/blackbaud/skyux/issues/2910)) ([357c3eb](https://github.com/blackbaud/skyux/commit/357c3eb3350b9330a5c04eea480b10d046c4d9d4))
* **components/datetime:** datepicker emits touched status when focus leaves composite control ([#2909](https://github.com/blackbaud/skyux/issues/2909)) ([08a7063](https://github.com/blackbaud/skyux/commit/08a7063e4d923bdda0960174ddd567bb62ef9a23))
* **components/datetime:** timepicker minute picker highlights closest passed time ([#2900](https://github.com/blackbaud/skyux/issues/2900)) ([b85231e](https://github.com/blackbaud/skyux/commit/b85231ee6ba25999c97aebb88dc724f04e2646ea))

## [11.22.0](https://github.com/blackbaud/skyux/compare/11.21.0...11.22.0) (2024-11-14)


### Features

* **components/datetime:** tokenize datepicker styles ([#2880](https://github.com/blackbaud/skyux/issues/2880)) ([3da9930](https://github.com/blackbaud/skyux/commit/3da9930861a23f309a66d289fc26aac19a5e4067))
* **components/lookup:** tokenize autocomplete styles ([#2902](https://github.com/blackbaud/skyux/issues/2902)) ([1a15087](https://github.com/blackbaud/skyux/commit/1a1508740910ee20e6e82eca0d98d877411e6ed5))


### Bug Fixes

* **components/i18n:** remove deprecated features from generated resources module ([#2905](https://github.com/blackbaud/skyux/issues/2905)) ([04bae38](https://github.com/blackbaud/skyux/commit/04bae38710740339258a8ccc81e95240051005fd))
* **sdk/skyux-eslint:** remove schematics to minimize dependency requirements for Node.js consumers ([#2906](https://github.com/blackbaud/skyux/issues/2906)) ([8724ec2](https://github.com/blackbaud/skyux/commit/8724ec2b9feafa07a8344df55a0b96a49f9238be))

## [11.21.0](https://github.com/blackbaud/skyux/compare/11.20.0...11.21.0) (2024-11-12)


### Features

* **components/ag-grid:** allow custom row class rules ([#2897](https://github.com/blackbaud/skyux/issues/2897)) ([cdaf390](https://github.com/blackbaud/skyux/commit/cdaf3906ff63ff75d8d9feda9f680abf2a110001))
* **components/datetime:** add date range picker harness ([#2885](https://github.com/blackbaud/skyux/issues/2885)) ([ee4e34e](https://github.com/blackbaud/skyux/commit/ee4e34e7623dd24546ac75756d58913112ec5cd9))

## [11.20.0](https://github.com/blackbaud/skyux/compare/11.19.2...11.20.0) (2024-11-08)


### Features

* **components/indicators:** tokenize token styles ([#2884](https://github.com/blackbaud/skyux/issues/2884)) ([d01c2f5](https://github.com/blackbaud/skyux/commit/d01c2f5d71073b0f572ee123dc99897d5da94db9))

## [11.19.2](https://github.com/blackbaud/skyux/compare/11.19.1...11.19.2) (2024-11-07)


### Bug Fixes

* **components/ag-grid:** hidden header showing as `undefined` ([#2893](https://github.com/blackbaud/skyux/issues/2893)) ([498486c](https://github.com/blackbaud/skyux/commit/498486cf275346063918fe864fd56f6268b8886f))

## [11.19.1](https://github.com/blackbaud/skyux/compare/11.19.0...11.19.1) (2024-11-06)


### Bug Fixes

* **code-examples:** datepicker code example invalid date bug ([#2886](https://github.com/blackbaud/skyux/issues/2886)) ([e77de74](https://github.com/blackbaud/skyux/commit/e77de746159c433136849303e37e2587d0ed388f))
* **components/ag-grid:** handle and set last focused cell context correctly ([#2889](https://github.com/blackbaud/skyux/issues/2889)) ([1ae817c](https://github.com/blackbaud/skyux/commit/1ae817ca9216106a3a0e5975a7a4e70204ddfcb9))
* **components/lists:** disable repeater item selection checkbox ([#2891](https://github.com/blackbaud/skyux/issues/2891)) ([effe402](https://github.com/blackbaud/skyux/commit/effe4026c7f60c5f4c7eedda3ad6dad1b5a8dfcc))
* **components/phone-field:** move phone field testing artifacts to correct location ([#2890](https://github.com/blackbaud/skyux/issues/2890)) ([348fa5a](https://github.com/blackbaud/skyux/commit/348fa5a731e88b2ecbad59cff1804f2a7069f1c2))

## [11.19.0](https://github.com/blackbaud/skyux/compare/11.18.0...11.19.0) (2024-11-01)


### Features

* **components/datetime:** tokenize date range picker styles ([#2882](https://github.com/blackbaud/skyux/issues/2882)) ([ffe6e72](https://github.com/blackbaud/skyux/commit/ffe6e7221cb2c3c7b8cc65cdeb4186e82a8593c3))
* **components/forms:** tokenize radio styles ([#2874](https://github.com/blackbaud/skyux/issues/2874)) ([4e833c4](https://github.com/blackbaud/skyux/commit/4e833c403b539385442c0db2d79ccf5781ed0f87))
* **components/indicators:** tokenize text highlight styles ([#2883](https://github.com/blackbaud/skyux/issues/2883)) ([19d9bd4](https://github.com/blackbaud/skyux/commit/19d9bd47ce2a714e6d112f61fb5a10d36d080038))
* **components/phone-field:** add phone field test harness ([#2849](https://github.com/blackbaud/skyux/issues/2849)) ([bb7e4a6](https://github.com/blackbaud/skyux/commit/bb7e4a64e57c2b42096e304a2de4964b5a4359ec))
* **components/theme:** tokenize body font size ([#2881](https://github.com/blackbaud/skyux/issues/2881)) ([8b508de](https://github.com/blackbaud/skyux/commit/8b508deca5d4e9533ab34d6247072cabeee74690))


### Bug Fixes

* **components/angular-tree-component:** handle key event when node is not passed ([#2878](https://github.com/blackbaud/skyux/issues/2878)) ([1bfa483](https://github.com/blackbaud/skyux/commit/1bfa48385a6318b1c67044a218c8b2c8b841fc99))

## [11.18.0](https://github.com/blackbaud/skyux/compare/11.17.0...11.18.0) (2024-10-30)


### Features

* add experimental `skyux-eslint` package for custom ESLint rules ([#2852](https://github.com/blackbaud/skyux/issues/2852)) ([659d628](https://github.com/blackbaud/skyux/commit/659d628157f211cff81688758be6bd1087356bc8))
* **components/forms:** tokenize checkbox styles ([#2872](https://github.com/blackbaud/skyux/issues/2872)) ([df3e290](https://github.com/blackbaud/skyux/commit/df3e290fa9abafa4f2a23ffa1a8f77c232c9939c))
* **components/lookup:** tokenize search styles ([#2868](https://github.com/blackbaud/skyux/issues/2868)) ([e9f2d57](https://github.com/blackbaud/skyux/commit/e9f2d57218fd188ca6694e70b044ba8ed675a361))


### Bug Fixes

* **components/datetime:** fix date range picker to emit `valueChanges` only once per change ([#2867](https://github.com/blackbaud/skyux/issues/2867)) ([8392489](https://github.com/blackbaud/skyux/commit/839248946b7892b9374426c744f668f8fe98de44))
* **components/lookup:** selection modal choices satisfy the required state of the lookup component ([#2876](https://github.com/blackbaud/skyux/issues/2876)) ([292b15b](https://github.com/blackbaud/skyux/commit/292b15b6b7bcd50c1426c46d0ac32ff440359850))

## [11.17.0](https://github.com/blackbaud/skyux/compare/11.16.0...11.17.0) (2024-10-29)


### Features

* **components/forms:** tokenize toggle switch styles ([#2865](https://github.com/blackbaud/skyux/issues/2865)) ([92865f8](https://github.com/blackbaud/skyux/commit/92865f829da0df14a90049565454fd72f168428e))


### Bug Fixes

* **components/lookup:** fix lookup component to emit `valueChanges` only once per change ([#2870](https://github.com/blackbaud/skyux/issues/2870)) ([e672f82](https://github.com/blackbaud/skyux/commit/e672f82e4e05b312ad40403048aa1c4ef3555b27))

## [11.16.0](https://github.com/blackbaud/skyux/compare/11.15.1...11.16.0) (2024-10-24)


### Features

* **components/avatar:** add avatar test harness ([#2840](https://github.com/blackbaud/skyux/issues/2840)) ([af101dc](https://github.com/blackbaud/skyux/commit/af101dc3fd171596a5cb07a1cc37ea97f66171c4))
* **components/core:** add `SkyMediaQueryController` to interact with breakpoints in tests ([#2802](https://github.com/blackbaud/skyux/issues/2802)) ([fa54b87](https://github.com/blackbaud/skyux/commit/fa54b8727869ff4a1d82b4dab81fedd243052421))
* **components/forms:** tokenize character counter styles ([#2859](https://github.com/blackbaud/skyux/issues/2859)) ([dfc4207](https://github.com/blackbaud/skyux/commit/dfc4207c10ffc39d450fbd8ee04cfa6d053270d8))
* **components/forms:** tokenize field group styles ([#2863](https://github.com/blackbaud/skyux/issues/2863)) ([a986aea](https://github.com/blackbaud/skyux/commit/a986aea719a3b7802ab13d1391e1dd187a654507))
* **components/lookup:** add `getControl()` method to the autocomplete test harness ([#2861](https://github.com/blackbaud/skyux/issues/2861)) ([1ed64cf](https://github.com/blackbaud/skyux/commit/1ed64cf333bf686a8976c4bb0de10348fc0db794))

## [11.15.1](https://github.com/blackbaud/skyux/compare/11.15.0...11.15.1) (2024-10-22)


### Bug Fixes

* **components/theme:** remove anchor tag tokens which changed css specificity ([#2856](https://github.com/blackbaud/skyux/issues/2856)) ([5d0cbb3](https://github.com/blackbaud/skyux/commit/5d0cbb3d0dc0bc5075a8eb070447cc8bfd17bccb))

## [11.15.0](https://github.com/blackbaud/skyux/compare/11.14.0...11.15.0) (2024-10-22)


### Features

* **components/core:** allow `currencyDisplay` to be specified for `SkyNumericOptions` ([#2817](https://github.com/blackbaud/skyux/issues/2817)) (Thanks @Blackbaud-MitchellThomas) ([a72bc34](https://github.com/blackbaud/skyux/commit/a72bc34d6dc1052f12144a68373673542ea68d04))
* **components/lists:** tokenize sort styles ([#2853](https://github.com/blackbaud/skyux/issues/2853)) ([6ff09a4](https://github.com/blackbaud/skyux/commit/6ff09a478d464ad9a6cfffdf238897f7d6752f8f))
* **components/popovers:** tokenize dropdown styles ([#2847](https://github.com/blackbaud/skyux/issues/2847)) ([37ee846](https://github.com/blackbaud/skyux/commit/37ee846691caae72771162443953b7063f43a83e))
* **components/tabs:** tokenize tabs styling ([#2850](https://github.com/blackbaud/skyux/issues/2850)) ([a209b3e](https://github.com/blackbaud/skyux/commit/a209b3ea7323dd39795bd6c5d5c81226d220c894))
* **components/theme:** tokenize border, sizing, and elevation styles ([#2855](https://github.com/blackbaud/skyux/issues/2855)) ([e414abf](https://github.com/blackbaud/skyux/commit/e414abf32aea63dcaf5bc890e173abbc8a7475cb))

## [11.14.0](https://github.com/blackbaud/skyux/compare/11.13.1...11.14.0) (2024-10-18)


### Features

* **components/datetime:** add datepicker test harness ([#2836](https://github.com/blackbaud/skyux/issues/2836)) ([b154d4c](https://github.com/blackbaud/skyux/commit/b154d4cbc2d595ce9665fd8351cb52f4ebbdad47))
* **components/help-inline:** tokenize help inline styles ([#2841](https://github.com/blackbaud/skyux/issues/2841)) ([12c8c9c](https://github.com/blackbaud/skyux/commit/12c8c9cda650e003699f1ae6a1525ccd7555fdd4))


### Bug Fixes

* **components/ag-grid:** merge row selection options ([#2845](https://github.com/blackbaud/skyux/issues/2845)) ([a64a1b6](https://github.com/blackbaud/skyux/commit/a64a1b6bff3ab9f9d0caafbbff92f03061ee4490))

## [11.13.1](https://github.com/blackbaud/skyux/compare/11.13.0...11.13.1) (2024-10-17)


### Bug Fixes

* **components/ag-grid:** adjust row selection options ([#2842](https://github.com/blackbaud/skyux/issues/2842)) ([2f1397c](https://github.com/blackbaud/skyux/commit/2f1397caa874754b228588ccb21a3e08a6f1bf53))

## [11.13.0](https://github.com/blackbaud/skyux/compare/11.12.0...11.13.0) (2024-10-17)


### Features

* **components/forms:** tokenize stacked input box styling ([#2834](https://github.com/blackbaud/skyux/issues/2834)) ([29d2a2e](https://github.com/blackbaud/skyux/commit/29d2a2e90fe0f90de573ebdaa69ff06e8643f8cd))
* **components/indicators:** tokenize chevron and expansion indicator styles ([#2837](https://github.com/blackbaud/skyux/issues/2837)) ([6b4ec78](https://github.com/blackbaud/skyux/commit/6b4ec78abc89434baf556335c957c5060aac78dc))


### Bug Fixes

* **components/pages:** update code example for action hub pattern ([#2824](https://github.com/blackbaud/skyux/issues/2824)) ([e0d8050](https://github.com/blackbaud/skyux/commit/e0d8050d0d5b589e9041b98eb27c633a4f078a4c))
* **components/theme:** public api publishes successfully ([#2838](https://github.com/blackbaud/skyux/issues/2838)) ([e296ef5](https://github.com/blackbaud/skyux/commit/e296ef5dbfd7bde57ebfc953fef1d3970727261a))

## [11.12.0](https://github.com/blackbaud/skyux/compare/11.11.2...11.12.0) (2024-10-16)


### Features

* **components/forms:** tokenize input box styling ([#2811](https://github.com/blackbaud/skyux/issues/2811)) ([30e0304](https://github.com/blackbaud/skyux/commit/30e030436aa23163423ad9e1497aaabd1166e9da))
* **components/lookup:** add test harnesses to country field ([#2822](https://github.com/blackbaud/skyux/issues/2822)) ([a5df333](https://github.com/blackbaud/skyux/commit/a5df333ef50fd586ba49e9e71eaab33ebb523e70))
* **components/theme:** tokenize button styling ([#2803](https://github.com/blackbaud/skyux/issues/2803)) ([f319508](https://github.com/blackbaud/skyux/commit/f319508ff587567dc43725227e8301e4e0973bdf))


### Bug Fixes

* **components/packages:** accommodate vscode settings with json comments ([#2833](https://github.com/blackbaud/skyux/issues/2833)) ([be34b8d](https://github.com/blackbaud/skyux/commit/be34b8de9740ccb38825d40d3438e0cde8b85b94))
* **components/pages:** constrain page sizing ([#2832](https://github.com/blackbaud/skyux/issues/2832)) ([e89fb87](https://github.com/blackbaud/skyux/commit/e89fb870687e56cc519b963e8c4f2a6af293be05))

## [11.11.2](https://github.com/blackbaud/skyux/compare/11.11.1...11.11.2) (2024-10-15)


### Bug Fixes

* **components/tabs:** push permalink query params via router ([#2828](https://github.com/blackbaud/skyux/issues/2828)) ([c2d24a1](https://github.com/blackbaud/skyux/commit/c2d24a115d6e9522ff60312d5975bd7cd1e7e5d7))

## [11.11.1](https://github.com/blackbaud/skyux/compare/11.11.0...11.11.1) (2024-10-15)


### Bug Fixes

* **components/theme:** address warning in styles ([#2826](https://github.com/blackbaud/skyux/issues/2826)) ([594a8ab](https://github.com/blackbaud/skyux/commit/594a8ab2d380c26d89f225624446fe8f2757c047))
* run schematic to set VSCode plugin setting to not expect flat configs for ESLint 9 which was included in `11.x.x` ([#2825](https://github.com/blackbaud/skyux/issues/2825)) ([96330a0](https://github.com/blackbaud/skyux/commit/96330a08003afa9f4d6afb8e308421f782cea7fd))

## [11.11.0](https://github.com/blackbaud/skyux/compare/11.10.0...11.11.0) (2024-10-11)


### Features

* **components/ag-grid:** support AG Grid 32.2.2 ([#2816](https://github.com/blackbaud/skyux/issues/2816)) ([8292e7d](https://github.com/blackbaud/skyux/commit/8292e7da3c83c059ce3e2a7936a26c5ea7f3a0d0))


### Bug Fixes

* **components/ag-grid:** capture sort changes in data manager when not using sort index ([#2820](https://github.com/blackbaud/skyux/issues/2820)) ([ed8fa6d](https://github.com/blackbaud/skyux/commit/ed8fa6de6f612246685a4c61e43937d3f05a0c43))
* **components/pages:** adjust page links spacing ([#2812](https://github.com/blackbaud/skyux/issues/2812)) ([fbb02ea](https://github.com/blackbaud/skyux/commit/fbb02ea96cacf09bc50d37fc50ae583df8a4cc63))

## [11.10.0](https://github.com/blackbaud/skyux/compare/11.9.0...11.10.0) (2024-10-10)


### Features

* **components/layout:** add test harnesses to fluid grid ([#2785](https://github.com/blackbaud/skyux/issues/2785)) ([2be5810](https://github.com/blackbaud/skyux/commit/2be58105ba7c8e0da9bd07d52c30b25172ef3e7a))
* **components/progress-indicator:** add progress indicator test harness ([#2814](https://github.com/blackbaud/skyux/issues/2814)) ([6ec100e](https://github.com/blackbaud/skyux/commit/6ec100e53fb3ba1c66ff89845536f53226ad7078))


### Bug Fixes

* **components/theme:** update style mixins to support angular 18.2.8 ([#2819](https://github.com/blackbaud/skyux/issues/2819)) ([2ed12cd](https://github.com/blackbaud/skyux/commit/2ed12cdbea5c398f964eb1bfedc3028a2645ccf3))

## [11.9.0](https://github.com/blackbaud/skyux/compare/11.8.0...11.9.0) (2024-10-09)


### Features

* **components/indicators:** tokenize key info styling ([#2804](https://github.com/blackbaud/skyux/issues/2804)) ([9cca793](https://github.com/blackbaud/skyux/commit/9cca7934061353ed3927316b2e08a8e73d03abf7))


### Bug Fixes

* **components/icon:** reorganize internal file structure for correct documentation output ([#2810](https://github.com/blackbaud/skyux/issues/2810)) ([08da772](https://github.com/blackbaud/skyux/commit/08da7720d9ae5d13dcc8af22281dcf5dfd0eebb7))
* **components/popovers:** update arrow position when scrolling in flex layout ([#2799](https://github.com/blackbaud/skyux/issues/2799)) ([#2808](https://github.com/blackbaud/skyux/issues/2808)) ([00c4b8f](https://github.com/blackbaud/skyux/commit/00c4b8f8a4ddc49bda2b7c8674d96e25d884486d))

## [10.44.2](https://github.com/blackbaud/skyux/compare/10.44.1...10.44.2) (2024-10-08)


### Bug Fixes

* **components/popovers:** update arrow position when scrolling in flex layout ([#2799](https://github.com/blackbaud/skyux/issues/2799)) ([3d031c8](https://github.com/blackbaud/skyux/commit/3d031c8e5c8241af1423a410e890d53e50a18da9))

## [11.8.0](https://github.com/blackbaud/skyux/compare/11.7.0...11.8.0) (2024-10-07)


### Features

* **components/forms:** add `linkUploadHintText` input to the file drop component ([#2796](https://github.com/blackbaud/skyux/issues/2796)) ([9f5e268](https://github.com/blackbaud/skyux/commit/9f5e26828e627c08ca2701a87d2ede5cf45353a4))
* **components/lookup:** add search test harness ([#2798](https://github.com/blackbaud/skyux/issues/2798)) ([ad579e7](https://github.com/blackbaud/skyux/commit/ad579e7cc2cc3851edbbf4cd4e5a0f8b0ece52d4))
* **components/pages:** add `sky-link-list-recently-accessed` component ([#2800](https://github.com/blackbaud/skyux/issues/2800)) ([0cf6a41](https://github.com/blackbaud/skyux/commit/0cf6a41cc905c2537eed8c66033355193f521ab9))
* **components/pages:** add `sky-link-list` component ([#2784](https://github.com/blackbaud/skyux/issues/2784)) ([537ef63](https://github.com/blackbaud/skyux/commit/537ef6320340adc43df48a4c35777360b82e87c0))
* **components/theme:** tokenize type and theme ([#2797](https://github.com/blackbaud/skyux/issues/2797)) ([17d65d9](https://github.com/blackbaud/skyux/commit/17d65d9cf9cf1ce114890a471ccb48ffeb757868))

## [11.7.0](https://github.com/blackbaud/skyux/compare/11.6.0...11.7.0) (2024-10-03)


### Features

* **components/lookup:** add autocomplete test harness ([#2789](https://github.com/blackbaud/skyux/issues/2789)) ([aca84f2](https://github.com/blackbaud/skyux/commit/aca84f2cdf4340b9719aea963c1fdc317e421bda))
* **components/pages:** add `sky-page-links` component ([#2781](https://github.com/blackbaud/skyux/issues/2781)) ([01e3fa8](https://github.com/blackbaud/skyux/commit/01e3fa836f201e7995cbe6c0991c033cf2d85c27))
* **components/popovers:** tokenize popover styling ([#2783](https://github.com/blackbaud/skyux/issues/2783)) ([1d7ed64](https://github.com/blackbaud/skyux/commit/1d7ed64e7bb354ecf3910b87517023d7c1901c2b))
* **components/toast:** tokenize toast styling ([#2791](https://github.com/blackbaud/skyux/issues/2791)) ([5a46bda](https://github.com/blackbaud/skyux/commit/5a46bdac65152d39ba8b65bf40e72673c7e2685b))


### Bug Fixes

* **components/ag-grid:** address deprecation warnings ([#2788](https://github.com/blackbaud/skyux/issues/2788)) ([c9695da](https://github.com/blackbaud/skyux/commit/c9695da523e3bb488cfab2b74a2e533d79bb3a08))
* **components/forms:** delay error display to allow clicks to content below to complete ([#2777](https://github.com/blackbaud/skyux/issues/2777)) ([3d9e73f](https://github.com/blackbaud/skyux/commit/3d9e73f4179c4a84e20645aebff38c0bd17717f6))
* **components/forms:** legends for radio group and field group are properly detectable by screen readers ([#2786](https://github.com/blackbaud/skyux/issues/2786)) ([92caefc](https://github.com/blackbaud/skyux/commit/92caefc347bc5dfad54edb1dbf7a778a6f01026a))
* **components/pages:** display dropdowns as inline and fix margins around wrapped buttons ([#2794](https://github.com/blackbaud/skyux/issues/2794)) ([21dba3b](https://github.com/blackbaud/skyux/commit/21dba3b5cc1eefa1493bf2f70ed2ad9184ad4aeb))
* **components/tiles:** remove horizontal spacing from tile dashboard in blocks page layout ([#2792](https://github.com/blackbaud/skyux/issues/2792)) ([c6ab957](https://github.com/blackbaud/skyux/commit/c6ab957d126c3c153829257436356df4073728ab))
* **sdk/testing:** adjust async matchers ([#2795](https://github.com/blackbaud/skyux/issues/2795)) ([ba68482](https://github.com/blackbaud/skyux/commit/ba68482b5ad62f18d91a232f976da91e6fa8bd46))

## [11.6.0](https://github.com/blackbaud/skyux/compare/11.5.0...11.6.0) (2024-09-27)


### Features

* **components/colorpicker:** add colorpicker test harness  ([#2768](https://github.com/blackbaud/skyux/issues/2768)) ([03dea32](https://github.com/blackbaud/skyux/commit/03dea3217ddca75e9644c3e3140db1a7f5d4f3cc))
* **components/forms:** add test harnesses for checkbox and checkbox group ([#2776](https://github.com/blackbaud/skyux/issues/2776)) ([7af1c8a](https://github.com/blackbaud/skyux/commit/7af1c8a180d9845d6d1d51e352a4ff727a094bac))
* **components/indicators:** tokenize alert styling ([#2771](https://github.com/blackbaud/skyux/issues/2771)) ([55bed24](https://github.com/blackbaud/skyux/commit/55bed24f24f23d6c38ce3f8d5580ea2526b019ac))
* **components/indicators:** tokenize label styling ([#2775](https://github.com/blackbaud/skyux/issues/2775)) ([65ccc00](https://github.com/blackbaud/skyux/commit/65ccc00715dbf7190d03970ecf60e90c7cd54ef1))
* **components/indicators:** tokenize status indicator styles ([#2778](https://github.com/blackbaud/skyux/issues/2778)) ([6551e25](https://github.com/blackbaud/skyux/commit/6551e25bd60a55de4f155f60ae18bda69ea19a2b))
* **components/layout:** tokenize box styling ([#2774](https://github.com/blackbaud/skyux/issues/2774)) ([8cb3892](https://github.com/blackbaud/skyux/commit/8cb3892c7d1c8850938e93d34c56bbe17db7716a))


### Bug Fixes

* **components/colorpicker:** set `aria-expanded` to false when closed with `cancel` button ([#2772](https://github.com/blackbaud/skyux/issues/2772)) ([291e6ce](https://github.com/blackbaud/skyux/commit/291e6ce646a256c65a5751e85703dffa7ea3ab9c))

## [11.5.0](https://github.com/blackbaud/skyux/compare/11.4.0...11.5.0) (2024-09-23)


### Features

* **components/ag-grid:** support AG Grid 32.2 ([#2759](https://github.com/blackbaud/skyux/issues/2759)) ([6915157](https://github.com/blackbaud/skyux/commit/691515788024aec4974f2183191c66d2a57cd637))


### Bug Fixes

* **components/core:** fix `SkyLogLevel` to support `--isolatedModules` ([#2766](https://github.com/blackbaud/skyux/issues/2766)) ([770ab4c](https://github.com/blackbaud/skyux/commit/770ab4c5064849b7c4ecc2bbacbdd677928205bc))

## [11.4.0](https://github.com/blackbaud/skyux/compare/11.3.0...11.4.0) (2024-09-20)


### Features

* **components/forms:** add harnesses for radio and radio group components ([#2754](https://github.com/blackbaud/skyux/issues/2754)) ([ca31508](https://github.com/blackbaud/skyux/commit/ca31508a00a258fd5b2b5523d01615c137664b4c))
* **components/pages:** add `helpKey` input to the page component ([#2739](https://github.com/blackbaud/skyux/issues/2739)) ([ed3f518](https://github.com/blackbaud/skyux/commit/ed3f5189c6e7ed1706b8d475daa344a13a6d67eb))


### Bug Fixes

* **components/datetime:** show minimum and maximum date in error message ([#2762](https://github.com/blackbaud/skyux/issues/2762)) ([d3b2e66](https://github.com/blackbaud/skyux/commit/d3b2e66a73760fd7e5bf5edc6a7c5500a44681b6))

## [11.3.0](https://github.com/blackbaud/skyux/compare/11.2.0...11.3.0) (2024-09-19)


### Features

* **components/ag-grid:** support changing the tab focus behavior ([#2748](https://github.com/blackbaud/skyux/issues/2748)) ([e63f738](https://github.com/blackbaud/skyux/commit/e63f73844be2b300df6e8e3ba4dd91a1bba7aaa9))


### Bug Fixes

* **components/ag-grid:** non-resizeable columns show a column divider but do not show a resize cursor or hover indicator ([#2757](https://github.com/blackbaud/skyux/issues/2757)) ([63d78d4](https://github.com/blackbaud/skyux/commit/63d78d43e559c604ce23d86850e3977830c0fa84))
* **components/ag-grid:** sort direction button is not visible when sorting is not active on a column ([#2743](https://github.com/blackbaud/skyux/issues/2743)) ([bb7c016](https://github.com/blackbaud/skyux/commit/bb7c01636c44fbe1ae4f3c108d9f84917d16b187))
* **sdk/eslint-config:** alternatively look for `angular-eslint` dependency ([#2755](https://github.com/blackbaud/skyux/issues/2755)) ([e1fd53c](https://github.com/blackbaud/skyux/commit/e1fd53c531d0985813c78625a6e8ecf8c3038552))
* update `@typescript-eslint/eslint-plugin` to use deprecated rule ([#2756](https://github.com/blackbaud/skyux/issues/2756)) ([a4ab15a](https://github.com/blackbaud/skyux/commit/a4ab15a40a3623c6c2dcf500ba77bad3635b4c18))
* update JSDocs to communicate that inline help features require a value for `labelText` ([#2745](https://github.com/blackbaud/skyux/issues/2745)) ([#2751](https://github.com/blackbaud/skyux/issues/2751)) ([708e754](https://github.com/blackbaud/skyux/commit/708e754a7a67ab4c84e05809c50ff52160b8f849))

## [11.2.0](https://github.com/blackbaud/skyux/compare/11.1.0...11.2.0) (2024-09-17)


### Features

* **components/phone-field:** update revalidation to occur on input ([#2744](https://github.com/blackbaud/skyux/issues/2744)) ([09af237](https://github.com/blackbaud/skyux/commit/09af237146b18b91fb2305f8de4c4b2457904c59))


### Bug Fixes

* **sdk/eslint-config:** remove utilization of the eslint deprecation plugin as it is not compatible with ESLint 9 ([#2746](https://github.com/blackbaud/skyux/issues/2746)) ([11d04f9](https://github.com/blackbaud/skyux/commit/11d04f91f40742e2230ae4b9535958327d62604b))

## [10.44.1](https://github.com/blackbaud/skyux/compare/10.44.0...10.44.1) (2024-09-17)


### Bug Fixes

* update JSDocs to communicate that inline help features require a value for `labelText` ([#2745](https://github.com/blackbaud/skyux/issues/2745)) ([c862bcd](https://github.com/blackbaud/skyux/commit/c862bcde12ef41fb92c63ba071e5d191c6c31502))

## [11.1.0](https://github.com/blackbaud/skyux/compare/11.0.0...11.1.0) (2024-09-13)


### Features

* add support for `google-libphonenumber@3.2.38` and `intl-tel-input@24.4.0` ([#2689](https://github.com/blackbaud/skyux/issues/2689)) ([0f0329c](https://github.com/blackbaud/skyux/commit/0f0329c939284e78945e3a60885c378d18f786db))
* **components/core:** update `SkyHelpService` to allow for updating global help and the utilization of a page default help key ([#2734](https://github.com/blackbaud/skyux/issues/2734)) ([def8123](https://github.com/blackbaud/skyux/commit/def8123e51ba0c32bae9deb7be96873881a3891d))


### Bug Fixes

* **components/datetime:** notify date range value changes when switching between calculators without datepickers ([#2738](https://github.com/blackbaud/skyux/issues/2738)) ([#2740](https://github.com/blackbaud/skyux/issues/2740)) ([5d371aa](https://github.com/blackbaud/skyux/commit/5d371aa54d5d3fe60b2e756ad638424cb94216d8))
* **components/modals:** modal footers do not reserve space when an empty form error array is provided ([#2730](https://github.com/blackbaud/skyux/issues/2730)) ([453e737](https://github.com/blackbaud/skyux/commit/453e7378d90ff9b16ff3b94a14adbd05a415126b))

## [10.44.0](https://github.com/blackbaud/skyux/compare/10.43.0...10.44.0) (2024-09-13)


### Features

* **components/popovers:** implement disclosure pattern for popovers ([#2729](https://github.com/blackbaud/skyux/issues/2729)) ([43a235c](https://github.com/blackbaud/skyux/commit/43a235c127c0b2e80eebd877d56b5949803c23a1))


### Bug Fixes

* **components/datetime:** notify date range value changes when switching between calculators without datepickers ([#2738](https://github.com/blackbaud/skyux/issues/2738)) ([06321ce](https://github.com/blackbaud/skyux/commit/06321cef8eff58e6c716305afc37765d7cf60b81))

## [11.0.0](https://github.com/blackbaud/skyux/compare/11.0.0-beta.1...11.0.0) (2024-09-11)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** added support for [AG Grid 32](https://blog.ag-grid.com/whats-new-in-ag-grid-32/)
* **components/datetime:** remove `startDateRequired` and `endDateRequired` inputs and update error validation ([#2654](https://github.com/blackbaud/skyux/issues/2654))
* **components/forms:** radio button add proper spacing when not in unordered lists ([#2670](https://github.com/blackbaud/skyux/issues/2670))
* **components/forms:** show all first class errors on touched ([#2624](https://github.com/blackbaud/skyux/issues/2624))
* **components/forms:** remove radio button extra space on top ([#2613](https://github.com/blackbaud/skyux/issues/2613))
* **components/lookup:** The lookup component has been updated to no longer set an incorrect `aria-labelledby` property on an internal element. This change may result in existing accessibility unit tests to fail; however, they were succeeding in error previously. Consumers should utilize the automatic accessibility provided by the `labelText` input on a wrapping input box. The `ariaLabel` and `ariaLabelledBy` inputs on the lookup component have been deprecated.
* **components/popovers:** remove `dismissOnBlur` input from popover and dropdown ([#2571](https://github.com/blackbaud/skyux/issues/2571)) ([ad63818](https://github.com/blackbaud/skyux/commit/ad63818c473d07e36618b02811a3a80acc2ae269))
* Custom properties used by compatibility stylesheets for previous SKY UX major versions have been removed. Consumers should adopt the updated styles within their applications.
* remove @skyux/omnibar-interop ([#2555](https://github.com/blackbaud/skyux/issues/2555))
* add support for Angular 18; drop support for Angular 17 ([#2419](https://github.com/blackbaud/skyux/issues/2419)) ([7a53bb5](https://github.com/blackbaud/skyux/commit/7a53bb5939eb96b8447c2dc2bc933e89969241f7))


### Features

* **components/ag-grid:** support AG Grid 32.1.0 ([#2681](https://github.com/blackbaud/skyux/issues/2681)) ([ee75bd2](https://github.com/blackbaud/skyux/commit/ee75bd21a0dd67f72fd0e6ef4a915674df52bd37))
* **components/ag-grid:** use SkyCheckboxComponent style for boolean fields ([#2625](https://github.com/blackbaud/skyux/issues/2625)) ([513a8cc](https://github.com/blackbaud/skyux/commit/513a8cc20227c574953998772fda4ffd6de60387))
* **components/ag-grid:** remember last position when tabbing in and out of the grid ([#2633](https://github.com/blackbaud/skyux/issues/2633)) ([5ccafdb](https://github.com/blackbaud/skyux/commit/5ccafdbd895398f138e00848de914322c9fd98d5))
* **components/ag-grid:** switch to using `setGridOption` for deprecated api calls ([#2637](https://github.com/blackbaud/skyux/issues/2637)) ([31de6e8](https://github.com/blackbaud/skyux/commit/31de6e82774136ab4302bdb6076c7de2b9142d65))
* **components/ag-grid:** option for hidden column heading ([#2615](https://github.com/blackbaud/skyux/issues/2615)) ([0aec3c8](https://github.com/blackbaud/skyux/commit/0aec3c84320c7fdf29178e359accf02876278417))
* **components/ag-grid:** remove enter key navigation in cell editors ([#2620](https://github.com/blackbaud/skyux/issues/2620)) ([383555c](https://github.com/blackbaud/skyux/commit/383555ce85dbe905738b2fe56f5e871b0559ed43))
* **components/forms:** add `SkyFileValidateFn` to public exports API ([#2663](https://github.com/blackbaud/skyux/issues/2663)) ([1f391fb](https://github.com/blackbaud/skyux/commit/1f391fb195cd988f090eaebf5f887c0595fafc61))
* **components/forms:** file attachment automatically creates download link for file uploads ([#2608](https://github.com/blackbaud/skyux/issues/2608)) ([321e93a](https://github.com/blackbaud/skyux/commit/321e93a937162ed2aed805dc4b850046489543d5))
* **components/forms:** update `sky-file-attachment` component to use `ControlValueAccessor`; deprecate `validateFn` attribute in favor of custom form control validators; deprecate `fileChange` event in favor of form control `valueChanges` observable ([#2603](https://github.com/blackbaud/skyux/issues/2603)) ([7a74fc7](https://github.com/blackbaud/skyux/commit/7a74fc7388a15e5ce2b18057551d05413b45d798))
* **components/packages:** warn when using ssr ([#2623](https://github.com/blackbaud/skyux/issues/2623)) ([8a753fb](https://github.com/blackbaud/skyux/commit/8a753fb85a723f45b62cbfa1dfffcc4b9032f257))
* remove compat variables for previous compat stylesheets ([#2598](https://github.com/blackbaud/skyux/issues/2598)) ([dd59411](https://github.com/blackbaud/skyux/commit/dd594112f99c5662c2778b956fc1a63ec054e447))
* **components/packages:** schematic to remove compat stylesheets ([#2564](https://github.com/blackbaud/skyux/issues/2564)) ([27dd361](https://github.com/blackbaud/skyux/commit/27dd361d32d1104298199966065e33d5f98c5556))
* **components/packages:** schematic to update `SkyHelpInlineModule` import from the indicators library to the help-inline library ([#2570](https://github.com/blackbaud/skyux/issues/2570)) ([1822746](https://github.com/blackbaud/skyux/commit/1822746eab32a1a5cf840b4fd3cfb88f93ed5b33))
* **components/packages:** schematic to update icon type imports from the indicators library to the icon library ([#2572](https://github.com/blackbaud/skyux/issues/2572)) ([dbeaf5b](https://github.com/blackbaud/skyux/commit/dbeaf5bee770656c0fffb6530c1e8689eff0c7a3))
* **components/packages:** schematic to update `async()` tests to use `waitForAsync()` ([#2489](https://github.com/blackbaud/skyux/issues/2489)) ([26a7036](https://github.com/blackbaud/skyux/commit/26a70362e534d4d4814d9388412b00c25c17d575))
* **components/popovers:** implement disclosure pattern for popovers ([#2717](https://github.com/blackbaud/skyux/issues/2717)) ([581fe08](https://github.com/blackbaud/skyux/commit/581fe08ba6b1d62d078808ec48ff48aa86835705))
* update Angular, `dompurify`, `eslint-plugin-deprecation`, `intl-tel-input`, and `validator` ([#2557](https://github.com/blackbaud/skyux/issues/2557)) ([1dd6b9b](https://github.com/blackbaud/skyux/commit/1dd6b9bcc4a820be02ff654e620d98935c93fe4e))
* add support for `normalize-scss@8` ([#2558](https://github.com/blackbaud/skyux/issues/2558)) ([6648df1](https://github.com/blackbaud/skyux/commit/6648df1524619b3c82c79cd3b16daeec38fad587))
* update `intl-tel-input` and `google-libphonenumber` dependencies ([#2542](https://github.com/blackbaud/skyux/issues/2542)) ([434d886](https://github.com/blackbaud/skyux/commit/434d886e10051c2b3fc1052feef8440a0e4dbe4c))


### Bug Fixes

* **code-examples:** update lookup code examples to all use the `searchAsync` event ([#2621](https://github.com/blackbaud/skyux/issues/2621)) ([#2632](https://github.com/blackbaud/skyux/issues/2632)) ([f86090d](https://github.com/blackbaud/skyux/commit/f86090d55fc9bf5f1a4050aa588b45fa7ecfeeaa))
* **components/ag-grid:** migrate `ColumnApi` to `GridApi` ([#2653](https://github.com/blackbaud/skyux/issues/2653)) ([94120e2](https://github.com/blackbaud/skyux/commit/94120e225f89ea8f694221447bcafc47724ca302))
* **components/ag-grid:** focused cell link outline ([#2622](https://github.com/blackbaud/skyux/issues/2622)) ([48a9c68](https://github.com/blackbaud/skyux/commit/48a9c68294d64feabbc2096bdce5d6573a5a0527))
* **components/core:** remove @angular/forms peer dependency ([#2566](https://github.com/blackbaud/skyux/issues/2566)) ([e61f1d4](https://github.com/blackbaud/skyux/commit/e61f1d4e50c0d10c8e0d49f2eba1ca02cfeeeb51))
* **components/datetime:** date range picker's datepickers are always required & datepicker `invalid` error is consistent ([#2719](https://github.com/blackbaud/skyux/issues/2719)) ([749b057](https://github.com/blackbaud/skyux/commit/749b05753119f19c67ef225de51e3043876d4b74))
* **components/datetime:** resources strings for default calculators are not resolved in the service ([#2536](https://github.com/blackbaud/skyux/issues/2536)) ([9ac8cd1](https://github.com/blackbaud/skyux/commit/9ac8cd1bd6b22adb85d3ebe236bc8f410ba4014f))
* **components/forms:** add unique ARIA labels to file drop item delete buttons ([#2700](https://github.com/blackbaud/skyux/issues/2700)) ([2670977](https://github.com/blackbaud/skyux/commit/2670977596a3825aef67466391d3a8585503565e))
* **components/forms:** add missing ARIA attributes to file attachment button ([#2680](https://github.com/blackbaud/skyux/issues/2680)) ([85a8cb1](https://github.com/blackbaud/skyux/commit/85a8cb1e01a07ddf74f4b360828a7910f01dc3d9))
* **components/forms:** separate file attachment help inline button from label ([#2675](https://github.com/blackbaud/skyux/issues/2675)) ([67c1496](https://github.com/blackbaud/skyux/commit/67c1496f4e9eb2cc8d576af4fa38a8bec13eb977))
* **components/forms:** update checkbox and checkbox group harness to return false instead of throw when no form errors are present ([#2640](https://github.com/blackbaud/skyux/issues/2640)) ([28c1fdd](https://github.com/blackbaud/skyux/commit/28c1fddc1f70f468dbd98a8614084cf2e8a3d438))
* **components/i18n:** switch to string union type ([#2523](https://github.com/blackbaud/skyux/issues/2523)) ([7393ae9](https://github.com/blackbaud/skyux/commit/7393ae9e73be83fe42a1878c393640e380be0919))
* **components/indicators:** add exports from `icon` and `help-inline` ([#2592](https://github.com/blackbaud/skyux/issues/2592)) ([f533ca2](https://github.com/blackbaud/skyux/commit/f533ca22824757d027f885a0348635a73d7a9e47))
* **components/packages:** limit migrations to project files ([#2713](https://github.com/blackbaud/skyux/issues/2713)) ([3f9d815](https://github.com/blackbaud/skyux/commit/3f9d815770f9b4ea5d5f347f35cfcc129956944d))
* **components/packages:** additional AG Grid event migrations ([#2662](https://github.com/blackbaud/skyux/issues/2662)) ([4f8626b](https://github.com/blackbaud/skyux/commit/4f8626b50e55b557110cb155d64d09c747286148))
* **components/packages:** update `move-class-to-library` to handle partial migration ([#2651](https://github.com/blackbaud/skyux/issues/2651)) ([c788c59](https://github.com/blackbaud/skyux/commit/c788c59b967d98ad45ec55ce96cdb752cfc980e7))
* use `booleanAttribute` transform instead of `SkyFormsUtility.coerceBooleanProperty` on boolean inputs ([#2533](https://github.com/blackbaud/skyux/issues/2533))


### Deprecations

* **components/forms:** deprecate `SkyFileAttachmentsModule`; create `SkyFileAttachmentModule` and `SkyFileDropModule` ([#2585](https://github.com/blackbaud/skyux/issues/2585)) ([1d57a2f](https://github.com/blackbaud/skyux/commit/1d57a2f18b81cf0f376b51eec36c6357d883bd3e))
* **components/lookup:** lookup component's `data` input has been deprecated and consumers should use the `searchAsync` event instead ([#2617](https://github.com/blackbaud/skyux/issues/2617)) ([#2618](https://github.com/blackbaud/skyux/issues/2618)) ([4bce259](https://github.com/blackbaud/skyux/commit/4bce2595903ad971832e6f8fe9b2fa72009e1de1))

## [11.0.0-beta.1](https://github.com/blackbaud/skyux/compare/11.0.0-beta.0...11.0.0-beta.1) (2024-09-11)


### Features

* **components/popovers:** implement disclosure pattern for popovers ([#2717](https://github.com/blackbaud/skyux/issues/2717)) ([581fe08](https://github.com/blackbaud/skyux/commit/581fe08ba6b1d62d078808ec48ff48aa86835705))


### Bug Fixes

* **components/datetime:** date range picker's datepickers are always required & datepicker `invalid` error is consistent ([#2719](https://github.com/blackbaud/skyux/issues/2719)) ([749b057](https://github.com/blackbaud/skyux/commit/749b05753119f19c67ef225de51e3043876d4b74))

## [11.0.0-beta.0](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.16...11.0.0-beta.0) (2024-09-10)


### Features

* add support for `axe-core@4.10.0` ([#2696](https://github.com/blackbaud/skyux/issues/2696)) ([#2718](https://github.com/blackbaud/skyux/issues/2718)) ([7221b5e](https://github.com/blackbaud/skyux/commit/7221b5ef14d2e5781b6c0e05b307fd6744da453a))


### Bug Fixes

* **components/packages:** limit migrations to project files ([#2713](https://github.com/blackbaud/skyux/issues/2713)) ([3f9d815](https://github.com/blackbaud/skyux/commit/3f9d815770f9b4ea5d5f347f35cfcc129956944d))

## [10.43.0](https://github.com/blackbaud/skyux/compare/10.42.0...10.43.0) (2024-09-09)


### Features

* add support for `axe-core@4.10.0` ([#2696](https://github.com/blackbaud/skyux/issues/2696)) ([48855a3](https://github.com/blackbaud/skyux/commit/48855a3ade96984aac2a62e95b1f0b4eac6102e7))


### Bug Fixes

* **components/ag-grid:** improve row selector performance ([#2691](https://github.com/blackbaud/skyux/issues/2691)) ([e1d391b](https://github.com/blackbaud/skyux/commit/e1d391bcf594fd5b03cf9ee189c067801d7d588f))
* **components/lookup:** add required label asterisk for template driven forms ([#2694](https://github.com/blackbaud/skyux/issues/2694)) ([2f25548](https://github.com/blackbaud/skyux/commit/2f25548870a035fb97c12d2667d477f9018c3961))

## [11.0.0-alpha.16](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.15...11.0.0-alpha.16) (2024-09-09)


### Bug Fixes

* **components/ag-grid:** improve row selector performance ([#2691](https://github.com/blackbaud/skyux/issues/2691)) ([#2710](https://github.com/blackbaud/skyux/issues/2710)) ([34ee162](https://github.com/blackbaud/skyux/commit/34ee162f837268a26946e63ec84ffd77a256b0e9))
* **components/forms:** add unique ARIA labels to file drop item delete buttons ([#2700](https://github.com/blackbaud/skyux/issues/2700)) ([2670977](https://github.com/blackbaud/skyux/commit/2670977596a3825aef67466391d3a8585503565e))
* **components/lookup:** add required label asterisk for template driven forms ([#2694](https://github.com/blackbaud/skyux/issues/2694)) ([#2711](https://github.com/blackbaud/skyux/issues/2711)) ([75c89f6](https://github.com/blackbaud/skyux/commit/75c89f61dec53428f3dcfc823c28b1d973da0922))
* **components/packages:** adjust AG Grid migration ([#2708](https://github.com/blackbaud/skyux/issues/2708)) ([1da3110](https://github.com/blackbaud/skyux/commit/1da3110bd681b8d1a82f4e07770f5446d57ac849))

## [11.0.0-alpha.15](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.14...11.0.0-alpha.15) (2024-09-06)


### ⚠ BREAKING CHANGES

* **components/forms:** radio button add proper spacing when not in unordered lists ([#2670](https://github.com/blackbaud/skyux/issues/2670))

### Features

* **components/ag-grid:** support AG Grid 32.1.0 ([#2681](https://github.com/blackbaud/skyux/issues/2681)) ([ee75bd2](https://github.com/blackbaud/skyux/commit/ee75bd21a0dd67f72fd0e6ef4a915674df52bd37))
* **components/theme:** add support for @skyux/icons@7.8.0 ([#2678](https://github.com/blackbaud/skyux/issues/2678)) ([#2703](https://github.com/blackbaud/skyux/issues/2703)) ([ec10383](https://github.com/blackbaud/skyux/commit/ec103837cd131655988b9baa030000af63dc06ab))


### Bug Fixes

* **components/forms:** add missing ARIA attributes to file attachment button ([#2680](https://github.com/blackbaud/skyux/issues/2680)) ([85a8cb1](https://github.com/blackbaud/skyux/commit/85a8cb1e01a07ddf74f4b360828a7910f01dc3d9))
* **components/forms:** radio button add proper spacing when not in unordered lists ([#2670](https://github.com/blackbaud/skyux/issues/2670)) ([9f47033](https://github.com/blackbaud/skyux/commit/9f47033d39d3e9b55b3ec14e96142ee78689347a))
* **components/forms:** separate file attachment help inline button from label ([#2675](https://github.com/blackbaud/skyux/issues/2675)) ([67c1496](https://github.com/blackbaud/skyux/commit/67c1496f4e9eb2cc8d576af4fa38a8bec13eb977))
* **components/forms:** stop requiring labelText in field group ([#2674](https://github.com/blackbaud/skyux/issues/2674)) ([#2677](https://github.com/blackbaud/skyux/issues/2677)) ([627f1d7](https://github.com/blackbaud/skyux/commit/627f1d71fb3ef1fedd0a89fdf5f7e2eb90ef1fc1))
* **components/icon:** variant input is respected for SVG-based icons ([#2688](https://github.com/blackbaud/skyux/issues/2688)) ([#2701](https://github.com/blackbaud/skyux/issues/2701)) ([1d6953c](https://github.com/blackbaud/skyux/commit/1d6953c3d166d8e0dc50e5a686aaf193916cffd7))

## [10.42.0](https://github.com/blackbaud/skyux/compare/10.41.5...10.42.0) (2024-09-06)


### Features

* **components/theme:** add support for @skyux/icons@7.8.0 ([#2678](https://github.com/blackbaud/skyux/issues/2678)) ([1997de3](https://github.com/blackbaud/skyux/commit/1997de3beb4b586a66dc78fc47f95c0fea74a885))


### Bug Fixes

* **components/forms:** stop requiring labelText in field group ([#2674](https://github.com/blackbaud/skyux/issues/2674)) ([a245e9a](https://github.com/blackbaud/skyux/commit/a245e9a71a7512ec9503a273c7dce1534c2dcdee))
* **components/icon:** variant input is respected for SVG-based icons ([#2688](https://github.com/blackbaud/skyux/issues/2688)) ([d5681a6](https://github.com/blackbaud/skyux/commit/d5681a627f6da97c1fb1b2b314f3b4ce04dfd187))

## [11.0.0-alpha.14](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.13...11.0.0-alpha.14) (2024-09-03)


### ⚠ BREAKING CHANGES

* **components/datetime:** remove deprecated required inputs and update error validation ([#2654](https://github.com/blackbaud/skyux/issues/2654))

### Features

* **components/ag-grid:** allow template ref cell renderers to be used for row actions in editable grids ([#2658](https://github.com/blackbaud/skyux/issues/2658)) ([59095c7](https://github.com/blackbaud/skyux/commit/59095c748f067b698bbe9f43067f0d83d0473e7b))
* **components/ag-grid:** implement sticky setting for column widths ([#2645](https://github.com/blackbaud/skyux/issues/2645)) ([196d0e5](https://github.com/blackbaud/skyux/commit/196d0e58fa504df9a223712d8a209ef2f4152a1d))
* **components/datetime:** remove deprecated required inputs and update error validation ([#2654](https://github.com/blackbaud/skyux/issues/2654)) ([052ea91](https://github.com/blackbaud/skyux/commit/052ea9199743dbc322d922517067b1a42528bc00))
* **components/forms:** update `SkyFileValidateFn` export ([#2663](https://github.com/blackbaud/skyux/issues/2663)) ([1f391fb](https://github.com/blackbaud/skyux/commit/1f391fb195cd988f090eaebf5f887c0595fafc61))


### Bug Fixes

* **components/forms:** update checkbox and checkbox group harness to return false instead of throw when no form errors are present ([#2640](https://github.com/blackbaud/skyux/issues/2640)) ([28c1fdd](https://github.com/blackbaud/skyux/commit/28c1fddc1f70f468dbd98a8614084cf2e8a3d438))
* **components/packages:** additional AG Grid event migrations ([#2662](https://github.com/blackbaud/skyux/issues/2662)) ([4f8626b](https://github.com/blackbaud/skyux/commit/4f8626b50e55b557110cb155d64d09c747286148))

## [10.41.5](https://github.com/blackbaud/skyux/compare/10.41.4...10.41.5) (2024-08-26)


### Bug Fixes

* **components/lists:** selectable repeater items do not log a checkbox `label` deprecation warning ([#2641](https://github.com/blackbaud/skyux/issues/2641)) ([110bfdf](https://github.com/blackbaud/skyux/commit/110bfdfeaa2c79417b9970b7fbee2c821febe660))

## [11.0.0-alpha.13](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.12...11.0.0-alpha.13) (2024-08-27)


### Features

* **components/ag-grid:** use SkyCheckboxComponent style for boolean fields ([#2625](https://github.com/blackbaud/skyux/issues/2625)) ([513a8cc](https://github.com/blackbaud/skyux/commit/513a8cc20227c574953998772fda4ffd6de60387))


### Bug Fixes

* **components/ag-grid:** migrate `ColumnApi` to `GridApi` ([#2653](https://github.com/blackbaud/skyux/issues/2653)) ([94120e2](https://github.com/blackbaud/skyux/commit/94120e225f89ea8f694221447bcafc47724ca302))
* **components/lists:** selectable repeater items do not log a checkbox `label` deprecation warning ([#2641](https://github.com/blackbaud/skyux/issues/2641)) ([#2643](https://github.com/blackbaud/skyux/issues/2643)) ([515f4ca](https://github.com/blackbaud/skyux/commit/515f4ca7e4c34a5c2381fff18cc9e2fbb883e10a))
* **components/packages:** update `move-class-to-library` to handle partial migration ([#2651](https://github.com/blackbaud/skyux/issues/2651)) ([c788c59](https://github.com/blackbaud/skyux/commit/c788c59b967d98ad45ec55ce96cdb752cfc980e7))

## [11.0.0-alpha.12](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.11...11.0.0-alpha.12) (2024-08-26)


### ⚠ BREAKING CHANGES

* **components/forms:** show all first class errors on touched ([#2624](https://github.com/blackbaud/skyux/issues/2624))
* **components/forms:** remove radio button extra space on top ([#2613](https://github.com/blackbaud/skyux/issues/2613))

### Features

* **components/ag-grid:** remember last position when tabbing in and out of the grid ([#2633](https://github.com/blackbaud/skyux/issues/2633)) ([5ccafdb](https://github.com/blackbaud/skyux/commit/5ccafdbd895398f138e00848de914322c9fd98d5))
* **components/ag-grid:** switch to using `setGridOption` for deprecated api calls ([#2637](https://github.com/blackbaud/skyux/issues/2637)) ([31de6e8](https://github.com/blackbaud/skyux/commit/31de6e82774136ab4302bdb6076c7de2b9142d65))


### Bug Fixes

* **code-examples:** update lookup code examples to all use the `searchAsync` event ([#2621](https://github.com/blackbaud/skyux/issues/2621)) ([#2632](https://github.com/blackbaud/skyux/issues/2632)) ([f86090d](https://github.com/blackbaud/skyux/commit/f86090d55fc9bf5f1a4050aa588b45fa7ecfeeaa))
* **components/forms:** remove radio button extra space on top ([#2613](https://github.com/blackbaud/skyux/issues/2613)) ([d2d358d](https://github.com/blackbaud/skyux/commit/d2d358dad523c06a77c76eef68beaab6ad62d72d))
* **components/forms:** show all first class errors on touched ([#2624](https://github.com/blackbaud/skyux/issues/2624)) ([e2739a1](https://github.com/blackbaud/skyux/commit/e2739a138b1f63649658e03f29c884b345b0ea4f))
* **components/packages:** handle edge cases for package migration ([#2638](https://github.com/blackbaud/skyux/issues/2638)) ([2d59fe2](https://github.com/blackbaud/skyux/commit/2d59fe2fd1e675a8f0a5c546804f2c32dfbf147e))

## [11.0.0-alpha.11](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.10...11.0.0-alpha.11) (2024-08-23)


### Bug Fixes

* **components/packages:** fix collection path to `workspace-check` schematic ([#2629](https://github.com/blackbaud/skyux/issues/2629)) ([f028516](https://github.com/blackbaud/skyux/commit/f028516a2d08cea344d9c747d986f1204ef16465))

## [11.0.0-alpha.10](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.9...11.0.0-alpha.10) (2024-08-23)


### ⚠ BREAKING CHANGES

* Custom properties used by compatibility stylesheets for previous SKY UX major versions have been removed. Consumers should adopt the updated styles within their applications.

### Features

* **components/ag-grid:** option for hidden column heading ([#2615](https://github.com/blackbaud/skyux/issues/2615)) ([0aec3c8](https://github.com/blackbaud/skyux/commit/0aec3c84320c7fdf29178e359accf02876278417))
* **components/ag-grid:** remove enter key navigation in cell editors ([#2620](https://github.com/blackbaud/skyux/issues/2620)) ([383555c](https://github.com/blackbaud/skyux/commit/383555ce85dbe905738b2fe56f5e871b0559ed43))
* **components/forms:** file attachment automatically creates download link for file uploads ([#2608](https://github.com/blackbaud/skyux/issues/2608)) ([321e93a](https://github.com/blackbaud/skyux/commit/321e93a937162ed2aed805dc4b850046489543d5))
* **components/forms:** update `sky-file-attachment` component to use `ControlValueAccessor`; deprecate `validateFn` attribute in favor of custom form control validators; deprecate `fileChange` event in favor of form control `valueChanges` observable ([#2603](https://github.com/blackbaud/skyux/issues/2603)) ([7a74fc7](https://github.com/blackbaud/skyux/commit/7a74fc7388a15e5ce2b18057551d05413b45d798))
* **components/packages:** warn when using ssr ([#2623](https://github.com/blackbaud/skyux/issues/2623)) ([8a753fb](https://github.com/blackbaud/skyux/commit/8a753fb85a723f45b62cbfa1dfffcc4b9032f257))
* remove compat variables for previous compat stylesheets ([#2598](https://github.com/blackbaud/skyux/issues/2598)) ([dd59411](https://github.com/blackbaud/skyux/commit/dd594112f99c5662c2778b956fc1a63ec054e447))


### Bug Fixes

* **code-examples:** update lookup code examples to all use the `searchAsync` event ([#2621](https://github.com/blackbaud/skyux/issues/2621)) ([041dc29](https://github.com/blackbaud/skyux/commit/041dc29197b625106a4874c72fb396fa2424c11d))
* `sky-form-errors` is no longer created and destroyed when form errors are present ([#2596](https://github.com/blackbaud/skyux/issues/2596)) ([#2606](https://github.com/blackbaud/skyux/issues/2606)) ([b23b00d](https://github.com/blackbaud/skyux/commit/b23b00d0d9906f43848ee604e9895b39ce2eacd5))
* **components/ag-grid:** focused cell link outline ([#2622](https://github.com/blackbaud/skyux/issues/2622)) ([48a9c68](https://github.com/blackbaud/skyux/commit/48a9c68294d64feabbc2096bdce5d6573a5a0527))
* **components/lookup:** autocomplete and lookup show wait in dropdown when using an async search when no dropdown was previously open ([#2610](https://github.com/blackbaud/skyux/issues/2610)) ([#2611](https://github.com/blackbaud/skyux/issues/2611)) ([537d702](https://github.com/blackbaud/skyux/commit/537d7022226d801f145828c421637d24f37396bd))
* **components/phone-field:** phone numbers validate when selected country is changed programmatically ([#2593](https://github.com/blackbaud/skyux/issues/2593)) ([#2609](https://github.com/blackbaud/skyux/issues/2609)) ([273c1db](https://github.com/blackbaud/skyux/commit/273c1db3440648f904ba2f656edf6bd42d90ad22))


### Deprecations

* **components/lookup:** lookup component's `data` input has been deprecated and consumers should use the `searchAsync` event instead ([#2617](https://github.com/blackbaud/skyux/issues/2617)) ([#2618](https://github.com/blackbaud/skyux/issues/2618)) ([4bce259](https://github.com/blackbaud/skyux/commit/4bce2595903ad971832e6f8fe9b2fa72009e1de1))

## [10.41.4](https://github.com/blackbaud/skyux/compare/10.41.3...10.41.4) (2024-08-22)


### Bug Fixes

* **code-examples:** update lookup code examples to all use the `searchAsync` event ([#2621](https://github.com/blackbaud/skyux/issues/2621)) ([041dc29](https://github.com/blackbaud/skyux/commit/041dc29197b625106a4874c72fb396fa2424c11d))


### Deprecations

* **components/lookup:** lookup component's `data` input has been deprecated and consumers should use the `searchAsync` event instead ([#2617](https://github.com/blackbaud/skyux/issues/2617)) ([e28887f](https://github.com/blackbaud/skyux/commit/e28887ffabf7831870501dc61749446e45be4e22))

## [10.41.3](https://github.com/blackbaud/skyux/compare/10.41.2...10.41.3) (2024-08-16)


### Bug Fixes

* `sky-form-errors` is no longer created and destroyed when form errors are present ([#2596](https://github.com/blackbaud/skyux/issues/2596)) ([416f1ea](https://github.com/blackbaud/skyux/commit/416f1ea017d57627a07491b046440a7d065ca690))
* **components/lookup:** autocomplete and lookup show wait in dropdown when using an async search when no dropdown was previously open ([#2610](https://github.com/blackbaud/skyux/issues/2610)) ([7250a20](https://github.com/blackbaud/skyux/commit/7250a207568ab2cf04b73f949ff84bdb4c57c906))
* **components/phone-field:** phone numbers validate when selected country is changed programmatically ([#2593](https://github.com/blackbaud/skyux/issues/2593)) ([6da7bb8](https://github.com/blackbaud/skyux/commit/6da7bb8d05c0645f3cc6c65386d6428d3d85b9e8))

## [11.0.0-alpha.9](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.8...11.0.0-alpha.9) (2024-08-12)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** added support for [AG Grid 32](https://blog.ag-grid.com/whats-new-in-ag-grid-32/)

### Features

* **components/ag-grid:** add support for AG Grid 32 ([#2573](https://github.com/blackbaud/skyux/issues/2573)) ([62139b9](https://github.com/blackbaud/skyux/commit/62139b92b0f8241b21bfb13e4b61192859b61567))
* **components/forms:** deprecate `SkyFileAttachmentsModule`; create `SkyFileAttachmentModule` and `SkyFileDropModule` ([#2585](https://github.com/blackbaud/skyux/issues/2585)) ([1d57a2f](https://github.com/blackbaud/skyux/commit/1d57a2f18b81cf0f376b51eec36c6357d883bd3e))
* **components/packages:** update schematic for AG Grid 32 ([#2579](https://github.com/blackbaud/skyux/issues/2579)) ([04241e8](https://github.com/blackbaud/skyux/commit/04241e8ca5ef58a14e6742a5e45883b0a9da0958))


### Bug Fixes

* **components/colorpicker:** match label text to easy mode label styling ([#2591](https://github.com/blackbaud/skyux/issues/2591)) ([#2594](https://github.com/blackbaud/skyux/issues/2594)) ([a8835f2](https://github.com/blackbaud/skyux/commit/a8835f2d3d488d05af21f4e386169be6fe5ab401))
* **components/forms:** fix field group `labelText` inputs to work with async pipe ([#2590](https://github.com/blackbaud/skyux/issues/2590)) ([#2600](https://github.com/blackbaud/skyux/issues/2600)) ([c02aeea](https://github.com/blackbaud/skyux/commit/c02aeea7f5f41246df62150af8187d5378a82494))
* **components/icon:** icon package is a peer dependency when used in other packages ([#2597](https://github.com/blackbaud/skyux/issues/2597)) ([a54fcdc](https://github.com/blackbaud/skyux/commit/a54fcdc6007d382f8dd214883e8aaa76c3183e86))
* **components/indicators:** add exports from `icon` and `help-inline` ([#2592](https://github.com/blackbaud/skyux/issues/2592)) ([f533ca2](https://github.com/blackbaud/skyux/commit/f533ca22824757d027f885a0348635a73d7a9e47))
* **components/pages:** use CSP_NONCE when creating style elements ([#2599](https://github.com/blackbaud/skyux/issues/2599)) ([#2601](https://github.com/blackbaud/skyux/issues/2601)) ([777e09c](https://github.com/blackbaud/skyux/commit/777e09c828d02c51301821253b83cf4fa2c6e077))
* **components/router:** fix `SkyHrefHarness` to find elements when `skyHref` is bound to a template variable ([#2580](https://github.com/blackbaud/skyux/issues/2580)) ([#2581](https://github.com/blackbaud/skyux/issues/2581)) ([c41d75f](https://github.com/blackbaud/skyux/commit/c41d75f6eee21ce3d672fd27a2fb4ad173c2bc22))

## [10.41.2](https://github.com/blackbaud/skyux/compare/10.41.1...10.41.2) (2024-08-08)


### Bug Fixes

* **components/colorpicker:** match label text to easy mode label styling ([#2591](https://github.com/blackbaud/skyux/issues/2591)) ([6abe29c](https://github.com/blackbaud/skyux/commit/6abe29cbe423d7a276adfa69093725150b88ef36))
* **components/forms:** fix field group `labelText` inputs to work with async pipe ([#2590](https://github.com/blackbaud/skyux/issues/2590)) ([43cd58b](https://github.com/blackbaud/skyux/commit/43cd58bd22231f139d6bb5c609b0f757fedb841a))
* **components/pages:** use CSP_NONCE when creating style elements ([#2599](https://github.com/blackbaud/skyux/issues/2599)) ([cb8e620](https://github.com/blackbaud/skyux/commit/cb8e62082934f2fd352ac9709f15f4068637657b))

## [10.41.1](https://github.com/blackbaud/skyux/compare/10.41.0...10.41.1) (2024-08-02)


### Bug Fixes

* **components/router:** fix `SkyHrefHarness` to find elements when `skyHref` is bound to a template variable ([#2580](https://github.com/blackbaud/skyux/issues/2580)) ([79ed2d0](https://github.com/blackbaud/skyux/commit/79ed2d0ed802a23a2f2089e1e3944240f39a16d9))

## [11.0.0-alpha.8](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.7...11.0.0-alpha.8) (2024-08-01)


### Features

* **components/packages:** schematic to remove compat stylesheets ([#2564](https://github.com/blackbaud/skyux/issues/2564)) ([27dd361](https://github.com/blackbaud/skyux/commit/27dd361d32d1104298199966065e33d5f98c5556))
* **components/packages:** schematic to update `SkyHelpInlineModule` import from the indicators library to the help-inline library ([#2570](https://github.com/blackbaud/skyux/issues/2570)) ([1822746](https://github.com/blackbaud/skyux/commit/1822746eab32a1a5cf840b4fd3cfb88f93ed5b33))
* **components/packages:** schematic to update icon type imports from the indicators library to the icon library ([#2572](https://github.com/blackbaud/skyux/issues/2572)) ([dbeaf5b](https://github.com/blackbaud/skyux/commit/dbeaf5bee770656c0fffb6530c1e8689eff0c7a3))
* **components/popovers:** remove `dismissOnBlur` input from popover and dropdown ([#2571](https://github.com/blackbaud/skyux/issues/2571)) ([ad63818](https://github.com/blackbaud/skyux/commit/ad63818c473d07e36618b02811a3a80acc2ae269))
* move help inline features out of developer preview for key info, box, and description list ([#2574](https://github.com/blackbaud/skyux/issues/2574)) ([#2575](https://github.com/blackbaud/skyux/issues/2575)) ([a857f15](https://github.com/blackbaud/skyux/commit/a857f15f76b6f250287516617d263ec15ddf36ba))


### Bug Fixes

* **components/core:** remove @angular/forms peer dependency ([#2566](https://github.com/blackbaud/skyux/issues/2566)) ([e61f1d4](https://github.com/blackbaud/skyux/commit/e61f1d4e50c0d10c8e0d49f2eba1ca02cfeeeb51))
* **components/layout:** fix key info display in page summary ([#2576](https://github.com/blackbaud/skyux/issues/2576)) ([#2577](https://github.com/blackbaud/skyux/issues/2577)) ([59dd585](https://github.com/blackbaud/skyux/commit/59dd5851bca3ff247238ed616ce74c0d34f7a9a2))
* **components/modals:** `SkyModalTestingController.closeTopModal` passes `reason` and `result` to the modal instance ([#2565](https://github.com/blackbaud/skyux/issues/2565)) ([#2567](https://github.com/blackbaud/skyux/issues/2567)) ([38c2778](https://github.com/blackbaud/skyux/commit/38c2778317d1f46f20cc53f61414d1fc438fe781))

## [10.41.0](https://github.com/blackbaud/skyux/compare/10.40.0...10.41.0) (2024-07-31)


### Features

* move help inline features out of developer preview for key info, box, and description list ([#2574](https://github.com/blackbaud/skyux/issues/2574)) ([1cd7b1e](https://github.com/blackbaud/skyux/commit/1cd7b1e2052f23a0a88b5bfdace41b36c852330a))


### Bug Fixes

* **components/layout:** fix key info display in page summary ([#2576](https://github.com/blackbaud/skyux/issues/2576)) ([944c329](https://github.com/blackbaud/skyux/commit/944c3299c608e616475c4b1c0e3bd4ce6694311c))
* **components/modals:** `SkyModalTestingController.closeTopModal` passes `reason` and `result` to the modal instance ([#2565](https://github.com/blackbaud/skyux/issues/2565)) ([0337f78](https://github.com/blackbaud/skyux/commit/0337f7825431699609f668d3408d353b59ba6896))

## [11.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.6...11.0.0-alpha.7) (2024-07-26)


### ⚠ BREAKING CHANGES

* remove @skyux/omnibar-interop ([#2555](https://github.com/blackbaud/skyux/issues/2555))

### Features

* add support for `normalize-scss@8` ([#2558](https://github.com/blackbaud/skyux/issues/2558)) ([6648df1](https://github.com/blackbaud/skyux/commit/6648df1524619b3c82c79cd3b16daeec38fad587))
* **components/forms:** improve file attachments error messaging for incorrect file types ([#2553](https://github.com/blackbaud/skyux/issues/2553)) ([#2562](https://github.com/blackbaud/skyux/issues/2562)) ([85677d2](https://github.com/blackbaud/skyux/commit/85677d2dac1c1c6eb09665b0b2dbc76ac02f0ea9))
* remove @skyux/omnibar-interop ([#2555](https://github.com/blackbaud/skyux/issues/2555)) ([d1a5240](https://github.com/blackbaud/skyux/commit/d1a5240e31c20069cfd8069dd2faa1dad40ef65a))
* update Angular, `dompurify`, `eslint-plugin-deprecation`, `intl-tel-input`, and `validator` ([#2557](https://github.com/blackbaud/skyux/issues/2557)) ([1dd6b9b](https://github.com/blackbaud/skyux/commit/1dd6b9bcc4a820be02ff654e620d98935c93fe4e))


### Bug Fixes

* **components/help-inline:** set `aria-controls` on help inline button when widget element exists ([#2541](https://github.com/blackbaud/skyux/issues/2541)) ([#2551](https://github.com/blackbaud/skyux/issues/2551)) ([7db3f06](https://github.com/blackbaud/skyux/commit/7db3f0634bae7988b43cd9f80a173c5bfe342f7f))
* **components/lists:** repeater focus styles show on focus-visible in modern theme ([#2554](https://github.com/blackbaud/skyux/issues/2554)) ([#2560](https://github.com/blackbaud/skyux/issues/2560)) ([f2d1de2](https://github.com/blackbaud/skyux/commit/f2d1de20c8976489e073e9615a80cdd67245f32a))

## [10.40.0](https://github.com/blackbaud/skyux/compare/10.39.0...10.40.0) (2024-07-26)


### Features

* **components/forms:** improve file attachments error messaging for incorrect file types ([#2553](https://github.com/blackbaud/skyux/issues/2553)) ([93404bf](https://github.com/blackbaud/skyux/commit/93404bf9a97eddcc9955139d374d7218d1f678ea))


### Bug Fixes

* **components/lists:** repeater focus styles show on focus-visible in modern theme ([#2554](https://github.com/blackbaud/skyux/issues/2554)) ([4c6e357](https://github.com/blackbaud/skyux/commit/4c6e357d3f9d8d426b7f08d93e6d982c59789f31))

## [11.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.5...11.0.0-alpha.6) (2024-07-25)


### ⚠ BREAKING CHANGES

* use `booleanAttribute` transform instead of `SkyFormsUtility.coerceBooleanProperty` on boolean inputs ([#2533](https://github.com/blackbaud/skyux/issues/2533))

### Features

* **components/core:** add scroll shadow directive ([#2537](https://github.com/blackbaud/skyux/issues/2537)) ([#2543](https://github.com/blackbaud/skyux/issues/2543)) ([e173771](https://github.com/blackbaud/skyux/commit/e173771e462856b3fe0c6446f4769eee5b508b8d))
* **components/icon:** upgrade icons library to 7.5.0 ([#2550](https://github.com/blackbaud/skyux/issues/2550)) ([53c9a4d](https://github.com/blackbaud/skyux/commit/53c9a4ddfcb0a4f58324fc806cb14d54b77c6eb0))
* update `intl-tel-input` and `google-libphonenumber` dependencies ([#2542](https://github.com/blackbaud/skyux/issues/2542)) ([434d886](https://github.com/blackbaud/skyux/commit/434d886e10051c2b3fc1052feef8440a0e4dbe4c))


### Bug Fixes

* **components/datetime:** resources strings for default calculators are not resolved in the service ([#2536](https://github.com/blackbaud/skyux/issues/2536)) ([9ac8cd1](https://github.com/blackbaud/skyux/commit/9ac8cd1bd6b22adb85d3ebe236bc8f410ba4014f))
* **components/indicators:** hide illustration while loading ([#2526](https://github.com/blackbaud/skyux/issues/2526)) ([#2530](https://github.com/blackbaud/skyux/issues/2530)) ([b384178](https://github.com/blackbaud/skyux/commit/b3841783f3d430b2df78c69a11257ad1b3c746c4))
* **components/lists:** remove `::ng-deep` from sort styles ([#2538](https://github.com/blackbaud/skyux/issues/2538)) ([#2547](https://github.com/blackbaud/skyux/issues/2547)) ([280cb96](https://github.com/blackbaud/skyux/commit/280cb96ad4147b4f9819c0d3d40aa5ee09d5face))
* **components/packages:** ignore `.nx` directory ([#2528](https://github.com/blackbaud/skyux/issues/2528)) ([72aa845](https://github.com/blackbaud/skyux/commit/72aa845099e15fd7d4c303ae8221ef6d12320300))
* **components/tiles:** remove `::ng-deep` from tile styles ([#2527](https://github.com/blackbaud/skyux/issues/2527)) ([#2532](https://github.com/blackbaud/skyux/issues/2532)) ([7b6b87a](https://github.com/blackbaud/skyux/commit/7b6b87ab72791d9b4b34ea1aaf8e45acfcc8cddd))
* use `booleanAttribute` transform instead of `SkyFormsUtility.coerceBooleanProperty` on boolean inputs ([#2533](https://github.com/blackbaud/skyux/issues/2533)) ([7531697](https://github.com/blackbaud/skyux/commit/7531697d701b1a99b93d2d5d6d2b92f6ee09529e))
* **components/help-inline:** set `aria-controls` on help inline button when widget element exists ([#2541](https://github.com/blackbaud/skyux/issues/2541)) ([55e7030](https://github.com/blackbaud/skyux/commit/55e7030cbd5dc7fd19e69917ab9ba7ef6f06de22))
* **components/lists:** remove `::ng-deep` from sort styles ([#2538](https://github.com/blackbaud/skyux/issues/2538)) ([deab22a](https://github.com/blackbaud/skyux/commit/deab22a1352bdb10e813087c3e2129926acd4695))
* **components/lookup:** lookup aria labels are now set appropriately when using the input box `labelText` input ([#2548](https://github.com/blackbaud/skyux/issues/2548)) ([73f9e68](https://github.com/blackbaud/skyux/commit/73f9e68d5a0804651df76349618c0c0b17e36bfb))

## [10.39.0](https://github.com/blackbaud/skyux/compare/10.38.0...10.39.0) (2024-07-25)


### Features

* **components/icon:** upgrade icons library to 7.5.0 ([#2549](https://github.com/blackbaud/skyux/issues/2549)) ([3c8b6b7](https://github.com/blackbaud/skyux/commit/3c8b6b7eacd69c95ed8e1d33c28ccdad6a82c266))


### Bug Fixes

* **components/help-inline:** set `aria-controls` on help inline button when widget element exists ([#2541](https://github.com/blackbaud/skyux/issues/2541)) ([55e7030](https://github.com/blackbaud/skyux/commit/55e7030cbd5dc7fd19e69917ab9ba7ef6f06de22))
* **components/lists:** remove `::ng-deep` from sort styles ([#2538](https://github.com/blackbaud/skyux/issues/2538)) ([deab22a](https://github.com/blackbaud/skyux/commit/deab22a1352bdb10e813087c3e2129926acd4695))
* **components/lookup:** lookup aria labels are now set appropriately when using the input box `labelText` input ([#2548](https://github.com/blackbaud/skyux/issues/2548)) ([73f9e68](https://github.com/blackbaud/skyux/commit/73f9e68d5a0804651df76349618c0c0b17e36bfb))

## [10.38.0](https://github.com/blackbaud/skyux/compare/10.37.4...10.38.0) (2024-07-23)


### Features

* **components/core:** add scroll shadow directive ([#2537](https://github.com/blackbaud/skyux/issues/2537)) ([db223ad](https://github.com/blackbaud/skyux/commit/db223adfcb20767ffc48f9392c2a7722ce109c79))

## [10.37.4](https://github.com/blackbaud/skyux/compare/10.37.3...10.37.4) (2024-07-22)


### Bug Fixes

* **components/indicators:** hide illustration while loading ([#2526](https://github.com/blackbaud/skyux/issues/2526)) ([bc029bd](https://github.com/blackbaud/skyux/commit/bc029bd098e98d62123295b5c82ab15fe780ff9d))
* **components/tiles:** remove `::ng-deep` from tile styles ([#2527](https://github.com/blackbaud/skyux/issues/2527)) ([09092d7](https://github.com/blackbaud/skyux/commit/09092d7b8d7eae39950cbc3209ff8dae5727251e))

## [11.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.4...11.0.0-alpha.5) (2024-07-19)


### Bug Fixes

* **components/packages:** check for existing `waitForAsync` import ([#2524](https://github.com/blackbaud/skyux/issues/2524)) ([ecaf9b8](https://github.com/blackbaud/skyux/commit/ecaf9b873b17efc63022bf4e017744dce8174ed5))

## [11.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.3...11.0.0-alpha.4) (2024-07-18)


### Features

* support Angular 18.1.1 ([#2521](https://github.com/blackbaud/skyux/issues/2521)) ([e9826c8](https://github.com/blackbaud/skyux/commit/e9826c89c77790d1586457a73d33f9cda8b9877e))


### Bug Fixes

* **components/i18n:** switch to string union type ([#2523](https://github.com/blackbaud/skyux/issues/2523)) ([7393ae9](https://github.com/blackbaud/skyux/commit/7393ae9e73be83fe42a1878c393640e380be0919))
* **components/layout:** remove onpush change detection from description list term to dynamically detect inline help inputs from description list content ([#2515](https://github.com/blackbaud/skyux/issues/2515)) ([#2516](https://github.com/blackbaud/skyux/issues/2516)) ([7d9f558](https://github.com/blackbaud/skyux/commit/7d9f558642334dcbb46cc6b594a1b55f546efb1a))
* **components/packages:** additional error handling for AG Grid schematic ([#2509](https://github.com/blackbaud/skyux/issues/2509)) ([#2512](https://github.com/blackbaud/skyux/issues/2512)) ([e200593](https://github.com/blackbaud/skyux/commit/e200593e35c31d1f4f66602412e16470d52cf612))

## [10.37.3](https://github.com/blackbaud/skyux/compare/10.37.2...10.37.3) (2024-07-17)


### Bug Fixes

* **components/layout:** remove onpush change detection from description list term to dynamically detect inline help inputs from description list content ([#2515](https://github.com/blackbaud/skyux/issues/2515)) ([2a5a1d1](https://github.com/blackbaud/skyux/commit/2a5a1d153eb801fe196d85ea359bb6ba144f8a2d))

## [10.37.2](https://github.com/blackbaud/skyux/compare/10.37.1...10.37.2) (2024-07-17)


### Bug Fixes

* **components/packages:** additional error handling for AG Grid schematic ([#2509](https://github.com/blackbaud/skyux/issues/2509)) ([27498a2](https://github.com/blackbaud/skyux/commit/27498a2ba227cf8ff98026c1f3990a0eb5f756ac))

## [11.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.2...11.0.0-alpha.3) (2024-07-16)


### Features

* **components/ag-grid:** add support for AG Grid 31.3.4 ([#2491](https://github.com/blackbaud/skyux/issues/2491)) ([#2499](https://github.com/blackbaud/skyux/issues/2499)) ([b432ef1](https://github.com/blackbaud/skyux/commit/b432ef1b425211253497a82852eaa49fc3b054e0))
* **components/packages:** schematic to update `async()` tests to use `waitForAsync()` ([#2489](https://github.com/blackbaud/skyux/issues/2489)) ([26a7036](https://github.com/blackbaud/skyux/commit/26a70362e534d4d4814d9388412b00c25c17d575))


### Bug Fixes

* **components/layout:** box headingHidden input shouldn't hide controls component ([#2505](https://github.com/blackbaud/skyux/issues/2505)) ([#2507](https://github.com/blackbaud/skyux/issues/2507)) ([e954de0](https://github.com/blackbaud/skyux/commit/e954de0e0162a4e5dff7a3b46ea8c19b59433dcf))
* **components/lists:** reorderable repeater will not throw a warning when no repeater items exist ([#2492](https://github.com/blackbaud/skyux/issues/2492)) ([#2501](https://github.com/blackbaud/skyux/issues/2501)) ([b438bda](https://github.com/blackbaud/skyux/commit/b438bdaf266fe2488f20d4490003a63578640f69))
* **sdk/testing:** `expectAsync` type includes async matchers from Jasmine ([#2503](https://github.com/blackbaud/skyux/issues/2503)) ([#2504](https://github.com/blackbaud/skyux/issues/2504)) ([fe19620](https://github.com/blackbaud/skyux/commit/fe196203122c46a7ef66fdc86f6cf8f9da9dc52a))

## [10.37.1](https://github.com/blackbaud/skyux/compare/10.37.0...10.37.1) (2024-07-16)


### Bug Fixes

* **components/help-inline:** add schematic for missing popovers peer which may be missing due to the package being added by schematic ([#2506](https://github.com/blackbaud/skyux/issues/2506)) ([6212fa7](https://github.com/blackbaud/skyux/commit/6212fa7af5b71e35f05526e5c0cc2145d02e2e4e))
* **components/layout:** box headingHidden input shouldn't hide controls component ([#2505](https://github.com/blackbaud/skyux/issues/2505)) ([dbdeb0d](https://github.com/blackbaud/skyux/commit/dbdeb0d72d3e119074caf2cf22f8ae555a479009))
* **components/lists:** reorderable repeater will not throw a warning when no repeater items exist ([#2492](https://github.com/blackbaud/skyux/issues/2492)) ([a01a108](https://github.com/blackbaud/skyux/commit/a01a108cc8cb95ff245dad6f9e472ba60ef1c350))
* **sdk/testing:** `expectAsync` type includes async matchers from Jasmine ([#2503](https://github.com/blackbaud/skyux/issues/2503)) ([b34086f](https://github.com/blackbaud/skyux/commit/b34086f230df8b7e9b2eb9a46ec2181c8bb64b19))

## [10.37.0](https://github.com/blackbaud/skyux/compare/10.36.0...10.37.0) (2024-07-16)


### Features

* **components/ag-grid:** add support for AG Grid 31.3.4 ([#2491](https://github.com/blackbaud/skyux/issues/2491)) ([9a720f2](https://github.com/blackbaud/skyux/commit/9a720f2e7306a59134ee5b0fdb59eea4db0a222b))

## [11.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.1...11.0.0-alpha.2) (2024-07-15)


### ⚠ BREAKING CHANGES

* **components/lookup:** The lookup component has been updated to no longer set an incorrect `aria-labelledby` property on an internal element. This change may result in existing accessibility unit tests to fail; however, they were succeeding in error previously. Consumers should utilize the automatic accessibility provided by the `labelText` input on a wrapping input box. The `ariaLabel` and `ariaLabelledBy` inputs on the lookup component have been deprecated.

### Features

* **components/ag-grid:** add support for AG Grid 31.3.2 ([#2450](https://github.com/blackbaud/skyux/issues/2450)) ([#2484](https://github.com/blackbaud/skyux/issues/2484)) ([d16bffe](https://github.com/blackbaud/skyux/commit/d16bffec159563a960dbcc6e7f2a01cfe2a516e1))
* **components/datetime:** add support for additional date formats to `SkyDatePipe` ([#2447](https://github.com/blackbaud/skyux/issues/2447)) ([#2469](https://github.com/blackbaud/skyux/issues/2469)) ([4564fcf](https://github.com/blackbaud/skyux/commit/4564fcfee1a2575529c59c4400c8aa175a841762))
* **components/help-inline:** update documentation and deprecate `indicators/help-inline` ([#2428](https://github.com/blackbaud/skyux/issues/2428)) ([#2441](https://github.com/blackbaud/skyux/issues/2441)) ([7a48433](https://github.com/blackbaud/skyux/commit/7a4843373077810356ed833f327c28b7a6a4776b))
* **components/icon:** use native fetch() for retrieving icon sprite ([#2478](https://github.com/blackbaud/skyux/issues/2478)) ([#2485](https://github.com/blackbaud/skyux/issues/2485)) ([7ac4062](https://github.com/blackbaud/skyux/commit/7ac406257d221b04dbc5609449edcdf4399d6d66))
* **components/layout:** add heading and inline help inputs to box component ([#2439](https://github.com/blackbaud/skyux/issues/2439)) ([#2482](https://github.com/blackbaud/skyux/issues/2482)) ([e6f3a78](https://github.com/blackbaud/skyux/commit/e6f3a78d5b330161de1f6abada5f1079d6fc784a))


### Bug Fixes

* **code-examples:** satisfy ESLint rules for core, forms, indicators, and inline form code examples ([#2432](https://github.com/blackbaud/skyux/issues/2432)) ([#2444](https://github.com/blackbaud/skyux/issues/2444)) ([04f10d7](https://github.com/blackbaud/skyux/commit/04f10d79427ce7a4b64b70c215f4f2c89807a9af))
* **code-examples:** satisfy ESLint rules for layout, lists, lookup, modals, pages, and others ([#2435](https://github.com/blackbaud/skyux/issues/2435)) ([#2457](https://github.com/blackbaud/skyux/issues/2457)) ([fa99742](https://github.com/blackbaud/skyux/commit/fa99742868ec32c5be4fc78059f7e6e60de45c9a))
* **components/datetime:** ignore extraneous properties when setting calculator value ([#2459](https://github.com/blackbaud/skyux/issues/2459)) ([#2460](https://github.com/blackbaud/skyux/issues/2460)) ([44654f1](https://github.com/blackbaud/skyux/commit/44654f12b0681b5f619e233c8a84ebb1f89c9ca7))
* **components/icon:** provide HTTP with interceptors ([#2474](https://github.com/blackbaud/skyux/issues/2474)) ([#2475](https://github.com/blackbaud/skyux/issues/2475)) ([e79d294](https://github.com/blackbaud/skyux/commit/e79d2943d77c401cf16f317b5b7cf67f944639a6))
* **components/lookup:** lookup aria labels are now set appropriately when using the input box labelText input ([#2465](https://github.com/blackbaud/skyux/issues/2465)) ([2cf7f90](https://github.com/blackbaud/skyux/commit/2cf7f90591fea56f23083b5430e9eee67289936e))
* **components/packages:** switch to `@ag-grid-devtools/cli` for AG Grid codemods ([#2483](https://github.com/blackbaud/skyux/issues/2483)) ([#2487](https://github.com/blackbaud/skyux/issues/2487)) ([4849e52](https://github.com/blackbaud/skyux/commit/4849e52667541c2a0a1a391d5cfa4991a7f035c9))
* **components/phone-field:** required phone field controls are not "touched" on initialization ([#2443](https://github.com/blackbaud/skyux/issues/2443)) ([#2448](https://github.com/blackbaud/skyux/issues/2448)) ([edeb684](https://github.com/blackbaud/skyux/commit/edeb6845f037afb816b96362abf50d65609400bd))
* **components/tiles:** do not expand/collapse content when help inline clicked ([#2468](https://github.com/blackbaud/skyux/issues/2468)) ([#2471](https://github.com/blackbaud/skyux/issues/2471)) ([7d10650](https://github.com/blackbaud/skyux/commit/7d10650c0eb82af6112c1b7f4953594d8d66a3aa))


### Reverts

* **components/help-inline:** stop propagation of click events ([#2458](https://github.com/blackbaud/skyux/issues/2458)) ([#2462](https://github.com/blackbaud/skyux/issues/2462)) ([ae58426](https://github.com/blackbaud/skyux/commit/ae584266c0d40205c508695cc7203e5a36f5c6c0))

## [10.36.0](https://github.com/blackbaud/skyux/compare/10.35.1...10.36.0) (2024-07-15)


### Features

* **components/icon:** use native fetch() for retrieving icon sprite ([#2478](https://github.com/blackbaud/skyux/issues/2478)) ([198d895](https://github.com/blackbaud/skyux/commit/198d89588ab7d758587aa12e3be1a9df634c7cbb))
* **components/layout:** add heading and inline help inputs to box component ([#2439](https://github.com/blackbaud/skyux/issues/2439)) ([c50280b](https://github.com/blackbaud/skyux/commit/c50280b250ca49bcfe2635c4dbc1bfe3207e5704))


### Bug Fixes

* **components/packages:** switch to `@ag-grid-devtools/cli` for AG Grid codemods ([#2483](https://github.com/blackbaud/skyux/issues/2483)) ([2fbfbef](https://github.com/blackbaud/skyux/commit/2fbfbefc15bf9f68ddefd2dbc8b9c5eebd9d2aca))

## [10.35.1](https://github.com/blackbaud/skyux/compare/10.35.0...10.35.1) (2024-07-12)


### Bug Fixes

* **components/icon:** provide HTTP with interceptors ([#2474](https://github.com/blackbaud/skyux/issues/2474)) ([8607208](https://github.com/blackbaud/skyux/commit/86072086e4133750817b9862ba9868e2690b33ea))

## [10.35.0](https://github.com/blackbaud/skyux/compare/10.34.0...10.35.0) (2024-07-11)


### Features

* **components/ag-grid:** add support for AG Grid 31.3.2 ([#2450](https://github.com/blackbaud/skyux/issues/2450)) ([cea996d](https://github.com/blackbaud/skyux/commit/cea996db6216e223c9998916e50ba7a4b78aa08f))
* **components/datetime:** add support for additional date formats to `SkyDatePipe` ([#2447](https://github.com/blackbaud/skyux/issues/2447)) ([bbfb330](https://github.com/blackbaud/skyux/commit/bbfb330a8bed125063098ffde6c99c0f1a3deea6))


### Bug Fixes

* **code-examples:** satisfy ESLint rules for core, forms, indicators, and inline form code examples ([#2432](https://github.com/blackbaud/skyux/issues/2432)) ([6bd1182](https://github.com/blackbaud/skyux/commit/6bd118283fbccbab4c67764d061a51da2b0c80cd))
* **code-examples:** satisfy ESLint rules for layout, lists, lookup, modals, pages, and others ([#2435](https://github.com/blackbaud/skyux/issues/2435)) ([73a4763](https://github.com/blackbaud/skyux/commit/73a47639b6349818b42de5c8d4dcbbf402c13884))
* **components/datetime:** ignore extraneous properties when setting calculator value ([#2459](https://github.com/blackbaud/skyux/issues/2459)) ([4d2d70a](https://github.com/blackbaud/skyux/commit/4d2d70a378d69af7b30370ed44641b036703ce47))
* **components/phone-field:** required phone field controls are not "touched" on initialization ([#2443](https://github.com/blackbaud/skyux/issues/2443)) ([84e1382](https://github.com/blackbaud/skyux/commit/84e1382a2233b381c8c8c859b38bd8f743ef672f))
* **components/tiles:** do not expand/collapse content when help inline clicked ([#2468](https://github.com/blackbaud/skyux/issues/2468)) ([8a173ce](https://github.com/blackbaud/skyux/commit/8a173ce0fbe5660806f17ede06323f590f944c1c))


### Reverts

* **components/help-inline:** stop propagation of click events ([#2458](https://github.com/blackbaud/skyux/issues/2458)) ([e08d883](https://github.com/blackbaud/skyux/commit/e08d88366c391455df53922ddc1719a6c66d0021))

## [11.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/11.0.0-alpha.0...11.0.0-alpha.1) (2024-07-08)


### Features

* **components/icon:** add internal support for SVG-based icons ([#2433](https://github.com/blackbaud/skyux/issues/2433)) ([#2436](https://github.com/blackbaud/skyux/issues/2436)) ([e459949](https://github.com/blackbaud/skyux/commit/e459949f64ecf8a4b5446e6fe3b7af8eac8bce65))


### Bug Fixes

* **code-examples:** satisfy ESLint rules for action button and AG Grid code examples ([#2423](https://github.com/blackbaud/skyux/issues/2423)) ([#2425](https://github.com/blackbaud/skyux/issues/2425)) ([a53dd0e](https://github.com/blackbaud/skyux/commit/a53dd0eb4ecf75c3b4d2bbcfb0cfbd7ea1d2bb9d))
* **code-examples:** satisfy ESLint rules for colorpicker code examples ([#2424](https://github.com/blackbaud/skyux/issues/2424)) ([#2429](https://github.com/blackbaud/skyux/issues/2429)) ([6d0457b](https://github.com/blackbaud/skyux/commit/6d0457bfbe23248f677a7f551c4cddb171ab8188))
* **code-examples:** satisfy ESLint rules for datetime code examples ([#2427](https://github.com/blackbaud/skyux/issues/2427)) ([#2434](https://github.com/blackbaud/skyux/issues/2434)) ([af4e92c](https://github.com/blackbaud/skyux/commit/af4e92cea8242f711e528da59b2cddf7991eef42))
* **components/forms:** file attachment components report file size errors with appropriate orders of magnitude ([#2437](https://github.com/blackbaud/skyux/issues/2437)) ([#2438](https://github.com/blackbaud/skyux/issues/2438)) ([7795565](https://github.com/blackbaud/skyux/commit/77955651a02a5e8acc5efc1a088be6814828b1e2))
* **components/forms:** improve default value handling for heading styles on form group components ([#2420](https://github.com/blackbaud/skyux/issues/2420)) ([#2440](https://github.com/blackbaud/skyux/issues/2440)) ([acd92a2](https://github.com/blackbaud/skyux/commit/acd92a22201a49a8228e7e7f6761cddd5ded7641))

## [10.34.0](https://github.com/blackbaud/skyux/compare/10.33.0...10.34.0) (2024-07-08)


### Features

* **components/help-inline:** update documentation and deprecate `indicators/help-inline` ([#2428](https://github.com/blackbaud/skyux/issues/2428)) ([8927671](https://github.com/blackbaud/skyux/commit/89276711d0b4a19a54e9cd1f00e72df3c0ee1596))
* **components/icon:** add internal support for SVG-based icons ([#2433](https://github.com/blackbaud/skyux/issues/2433)) ([3d61fe0](https://github.com/blackbaud/skyux/commit/3d61fe0c635209111a8a7b2de09492f48475d82f))


### Bug Fixes

* **code-examples:** satisfy ESLint rules for action button and AG Grid code examples ([#2423](https://github.com/blackbaud/skyux/issues/2423)) ([26c36f5](https://github.com/blackbaud/skyux/commit/26c36f5d745315fcd79c8a1392455fdf5735e1a4))
* **code-examples:** satisfy ESLint rules for colorpicker code examples ([#2424](https://github.com/blackbaud/skyux/issues/2424)) ([7d0d79b](https://github.com/blackbaud/skyux/commit/7d0d79b3ed0cc3b333f24672b7e2cd2a816f3a24))
* **code-examples:** satisfy ESLint rules for datetime code examples ([#2427](https://github.com/blackbaud/skyux/issues/2427)) ([e222a73](https://github.com/blackbaud/skyux/commit/e222a736564509baee593daa877d80bd42d8f966))
* **components/forms:** file attachment components report file size errors with appropriate orders of magnitude ([#2437](https://github.com/blackbaud/skyux/issues/2437)) ([8768cf9](https://github.com/blackbaud/skyux/commit/8768cf9ecbadaa7845d9093f3c2ed1516487095a))
* **components/forms:** improve default value handling for heading styles on form group components ([#2420](https://github.com/blackbaud/skyux/issues/2420)) ([ffa7946](https://github.com/blackbaud/skyux/commit/ffa79466cfa356db4495ec4b5116d9668b0cb54f))

## [11.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/10.33.0...11.0.0-alpha.0) (2024-07-03)


### ⚠ BREAKING CHANGES

* Added support for Angular 18 and removed support for Angular 17

### Features

* add support for Angular 18 ([#2419](https://github.com/blackbaud/skyux/issues/2419)) ([7a53bb5](https://github.com/blackbaud/skyux/commit/7a53bb5939eb96b8447c2dc2bc933e89969241f7))

## [10.33.0](https://github.com/blackbaud/skyux/compare/10.32.0...10.33.0) (2024-07-01)


### Features

* **components/forms:** remove preview tags from new form field features ([#2418](https://github.com/blackbaud/skyux/issues/2418)) ([8c9fa62](https://github.com/blackbaud/skyux/commit/8c9fa624808baa4d15b27cef736a145e972d60e2))
* **components/layout:** add `helpKey`, `helpPopoverContent`, and `helpPopoverTitle` inputs to the description list component ([#2413](https://github.com/blackbaud/skyux/issues/2413)) ([007961d](https://github.com/blackbaud/skyux/commit/007961dbdd56343fb9738a6cbabcd9ab0eb4746c))


### Bug Fixes

* **code-examples:** add mock help service provider to modal code example ([#2416](https://github.com/blackbaud/skyux/issues/2416)) ([5ce3292](https://github.com/blackbaud/skyux/commit/5ce3292eaa760d95445807792bdb369bdd6cbd99))
* **components/datetime:** fuzzy datepicker calendar updates appropriately when `futureDisabled` input is set after initialization ([#2406](https://github.com/blackbaud/skyux/issues/2406)) ([2c9c8a0](https://github.com/blackbaud/skyux/commit/2c9c8a00febfa7cc9c151727d40401d512189d47))
* **components/help-inline:** mark `labelledBy` input as "internal" ([#2414](https://github.com/blackbaud/skyux/issues/2414)) ([6851c7c](https://github.com/blackbaud/skyux/commit/6851c7c11a151984803316cf3175b74fd0fe6ba5))

## [10.32.0](https://github.com/blackbaud/skyux/compare/10.31.1...10.32.0) (2024-07-01)


### Features

* **components/indicators:** add `helpKey`, `helpPopoverContent`, and `helpPopoverTitle` inputs to the key info component ([#2410](https://github.com/blackbaud/skyux/issues/2410)) ([b87c21f](https://github.com/blackbaud/skyux/commit/b87c21fe55d25368c6acc223f66873093ff953b0))
* **components/indicators:** add help-inline button inputs to status indicator ([#2394](https://github.com/blackbaud/skyux/issues/2394)) ([f3fc72a](https://github.com/blackbaud/skyux/commit/f3fc72accab6290f9ff788be32040485aeeec773))
* **components/modals:** add `helpKey`, `helpPopoverContent`, and `helpPopoverTitle` inputs to the modal component ([#2402](https://github.com/blackbaud/skyux/issues/2402)) ([1cb842a](https://github.com/blackbaud/skyux/commit/1cb842ad83dc4e628ebf9a0d536d42a4813d89a7))
* **components/progress-indicator:** add help inline to progress indicator component ([#2268](https://github.com/blackbaud/skyux/issues/2268)) ([860889b](https://github.com/blackbaud/skyux/commit/860889b3cbc0f4065f5c0847b06a97205bae33bd))


### Bug Fixes

* **components/datetime:** refine modal date range picker horizontal spacing ([#2404](https://github.com/blackbaud/skyux/issues/2404)) ([3c70c6b](https://github.com/blackbaud/skyux/commit/3c70c6b85caa914f72c4ecf43452bbf7607f57d4))
* **components/forms:** fix file drop code example ([#2411](https://github.com/blackbaud/skyux/issues/2411)) ([3426096](https://github.com/blackbaud/skyux/commit/342609602728780e2edc215a23224f059be13935))
* **components/help-inline:** help inline test content is appropriately styled ([#2407](https://github.com/blackbaud/skyux/issues/2407)) ([d6b945d](https://github.com/blackbaud/skyux/commit/d6b945da82fbdb7ed82039bf0bd21266e89a9213))
* **components/help-inline:** implement `@skyux/icon` instead of FontAwesome ([#2399](https://github.com/blackbaud/skyux/issues/2399)) ([366e9c0](https://github.com/blackbaud/skyux/commit/366e9c02a2d4c374b4c405818aa4b9b5b5984beb))
* **components/help-inline:** stop propagation of click events ([#2412](https://github.com/blackbaud/skyux/issues/2412)) ([e47b357](https://github.com/blackbaud/skyux/commit/e47b35739e76839c29f38648bf031ad2dbe4acec))

## [10.31.1](https://github.com/blackbaud/skyux/compare/10.31.0...10.31.1) (2024-06-25)


### Bug Fixes

* **components/indicators:** re-add lambda component exports for legacy icons ([#2397](https://github.com/blackbaud/skyux/issues/2397)) ([37f6094](https://github.com/blackbaud/skyux/commit/37f60946cb496cf3049c7b4575d86c62409e92d8))

## [10.31.0](https://github.com/blackbaud/skyux/compare/10.30.1...10.31.0) (2024-06-25)


### Features

* **components/indicators:** move `@skyux/icon` components to separate package ([#2383](https://github.com/blackbaud/skyux/issues/2383)) ([075c24a](https://github.com/blackbaud/skyux/commit/075c24a1b97013ab9cebc363c7fed9201df9fe3d))
* **components/tiles:** add help key and inline help to the tile component ([#2390](https://github.com/blackbaud/skyux/issues/2390)) ([69ece27](https://github.com/blackbaud/skyux/commit/69ece27e7ce2670e3d86743205721d5351b7a344))


### Bug Fixes

* **components/colorpicker:** colorpicker shows appropriate error styles and required indicator ([#2395](https://github.com/blackbaud/skyux/issues/2395)) ([ea23f69](https://github.com/blackbaud/skyux/commit/ea23f69c68190cdf537012e0c8e758f3accdd3d9))
* **components/datetime:** date range picker elements horizontal spacing rules applied to responsive containers ([#2393](https://github.com/blackbaud/skyux/issues/2393)) ([4c8475d](https://github.com/blackbaud/skyux/commit/4c8475d2c10cdb59a81e053fca253f7db0bba99d))

## [10.30.1](https://github.com/blackbaud/skyux/compare/10.30.0...10.30.1) (2024-06-25)


### Bug Fixes

* **components/core:** adjust viewkeeper element size when parent element's size changes ([#2388](https://github.com/blackbaud/skyux/issues/2388)) ([0dd85c8](https://github.com/blackbaud/skyux/commit/0dd85c80970e263c54928d53ae90d39c19aaa1fc))
* **components/theme:** update icon metadata ([#2387](https://github.com/blackbaud/skyux/issues/2387)) ([54e3fb3](https://github.com/blackbaud/skyux/commit/54e3fb39882312335dd8ab15f030641511c1b786))

## [10.30.0](https://github.com/blackbaud/skyux/compare/10.29.0...10.30.0) (2024-06-24)


### Features

* **components/forms:** update helpKey docs ([#2385](https://github.com/blackbaud/skyux/issues/2385)) ([2670a52](https://github.com/blackbaud/skyux/commit/2670a521844401e2a35af73a5a25ce9d5daaba65))

## [10.29.0](https://github.com/blackbaud/skyux/compare/10.28.0...10.29.0) (2024-06-24)


### Features

* **components/angular-tree-component:** add help key and inline help to tree nodes ([#2379](https://github.com/blackbaud/skyux/issues/2379)) ([f9b2197](https://github.com/blackbaud/skyux/commit/f9b2197561e3848203f6a55687ca39c830837951))
* **components/colorpicker:** add `hintText`, `helpKey`, `labelHidden`, and `stacked` inputs to colorpicker ([#2374](https://github.com/blackbaud/skyux/issues/2374)) ([f013ca5](https://github.com/blackbaud/skyux/commit/f013ca5e4bcb491a112caba8a4399f6aa939b74c))
* **components/colorpicker:** update colorpicker code examples ([#2382](https://github.com/blackbaud/skyux/issues/2382)) ([b8d9a66](https://github.com/blackbaud/skyux/commit/b8d9a66372e69ae185fc6a40d2707e681229c03c))
* **components/theme:** add new-tab icon ([#2380](https://github.com/blackbaud/skyux/issues/2380)) ([3b9ec05](https://github.com/blackbaud/skyux/commit/3b9ec05ba322584755b556fd7fa6ba47c416b93d))


### Bug Fixes

* **components/packages:** update package group name to `@skyux/packages` ([#2375](https://github.com/blackbaud/skyux/issues/2375)) ([ebe51fd](https://github.com/blackbaud/skyux/commit/ebe51fd47b2c4828a5791fbdd75bc8d371a23e14))

## [10.28.0](https://github.com/blackbaud/skyux/compare/10.27.0...10.28.0) (2024-06-21)


### Features

* **components/forms:** update input box code examples ([#2364](https://github.com/blackbaud/skyux/issues/2364)) ([45d7c4f](https://github.com/blackbaud/skyux/commit/45d7c4f4a05e03e6c0c24fc88bcb6165e929f8b3))

## [10.27.0](https://github.com/blackbaud/skyux/compare/10.26.0...10.27.0) (2024-06-20)


### Features

* **components/forms:** automatically add required validator to checkbox group ([#2366](https://github.com/blackbaud/skyux/issues/2366)) ([105256c](https://github.com/blackbaud/skyux/commit/105256c177f5f0dcbbc92e7302ec2baed5252e3f))


### Bug Fixes

* **components/help-inline:** add `@skyux/help-inline` to the `ng update` group ([#2372](https://github.com/blackbaud/skyux/issues/2372)) ([266d8f4](https://github.com/blackbaud/skyux/commit/266d8f49fc22c5e8730e524575ed2a43634d399f))
* **components/help-inline:** remove dependency on indicators package ([#2370](https://github.com/blackbaud/skyux/issues/2370)) ([e368416](https://github.com/blackbaud/skyux/commit/e3684168aec7a7ff3836405ceae76f14e8736f90))

## [10.26.0](https://github.com/blackbaud/skyux/compare/10.25.0...10.26.0) (2024-06-17)


### Features

* **components/forms:** update checkbox code examples ([#2367](https://github.com/blackbaud/skyux/issues/2367)) ([8fb73c9](https://github.com/blackbaud/skyux/commit/8fb73c9b988854cdf238fa7e7badfe6a576cef5e))
* **components/forms:** update file attachment code example ([#2361](https://github.com/blackbaud/skyux/issues/2361)) ([1abb44a](https://github.com/blackbaud/skyux/commit/1abb44ae2addba2ee8ef28da8e4aed21ba37e2b2))


### Bug Fixes

* **components/datetime:** adjust date range picker component vertical spacing in responsive containers ([#2365](https://github.com/blackbaud/skyux/issues/2365)) ([a4faf0d](https://github.com/blackbaud/skyux/commit/a4faf0d95e1a600b4276e49f8237e192c3161b43))
* **components/popovers:** support popover in horizontal scrolling elements ([#2356](https://github.com/blackbaud/skyux/issues/2356)) ([3d2a063](https://github.com/blackbaud/skyux/commit/3d2a06375413a48abbb7171df2508cd1b4f2d442))

## [10.25.0](https://github.com/blackbaud/skyux/compare/10.24.0...10.25.0) (2024-06-11)


### Features

* **components/datetime:** add form errors to fuzzy datepicker ([#2357](https://github.com/blackbaud/skyux/issues/2357)) ([ee42c7f](https://github.com/blackbaud/skyux/commit/ee42c7f0ddf97a81340cd838735abf1af306ed43))
* **components/forms:** update radio button code examples ([#2360](https://github.com/blackbaud/skyux/issues/2360)) ([31495cf](https://github.com/blackbaud/skyux/commit/31495cff6b7b634c61d40fb760832212c1dad2f7))


### Bug Fixes

* **components/ag-grid:** row delete confirmation should still show when first column is hidden ([#2358](https://github.com/blackbaud/skyux/issues/2358)) ([cc3ec7b](https://github.com/blackbaud/skyux/commit/cc3ec7b054aa17ee8b640c19f83a3d34308d2667))
* **components/text-editor:** label and help inline misalign ([#2354](https://github.com/blackbaud/skyux/issues/2354)) ([4df3be4](https://github.com/blackbaud/skyux/commit/4df3be4e3cf28268af9675c8c0b30fede6a4b904))

## [10.24.0](https://github.com/blackbaud/skyux/compare/10.23.0...10.24.0) (2024-06-10)


### Features

* **components/datetime:** add form errors to date range picker ([#2347](https://github.com/blackbaud/skyux/issues/2347)) ([c15d6af](https://github.com/blackbaud/skyux/commit/c15d6af4db45c8c501eb20eda9eccaa8a039e5f4))
* **components/datetime:** update datepicker code examples ([#2349](https://github.com/blackbaud/skyux/issues/2349)) ([d42a5cd](https://github.com/blackbaud/skyux/commit/d42a5cd454ad441e7b8d523a4060e67b42564b0b))
* **components/lookup:** update lookup code examples ([#2345](https://github.com/blackbaud/skyux/issues/2345)) ([c5b78b0](https://github.com/blackbaud/skyux/commit/c5b78b0e0b96056d785ff45b9a41167c251f27a1))


### Bug Fixes

* **components/ag-grid:** data manager should capture when sort is removed ([#2351](https://github.com/blackbaud/skyux/issues/2351)) ([f70b156](https://github.com/blackbaud/skyux/commit/f70b156858dbb25763113e18472c4d2ee80890eb))
* **components/ag-grid:** disable row selection checkbox ([#2348](https://github.com/blackbaud/skyux/issues/2348)) ([3ab699a](https://github.com/blackbaud/skyux/commit/3ab699a71ff9fe032c37627a4eb4a41d9bd9530f))
* **components/text-editor:** support transparency on text background color ([#2350](https://github.com/blackbaud/skyux/issues/2350)) ([643f58d](https://github.com/blackbaud/skyux/commit/643f58d2882366144a2a3b7316d68f59e2d08dc8))

## [10.23.0](https://github.com/blackbaud/skyux/compare/10.22.0...10.23.0) (2024-06-06)


### Features

* **components/datetime:** update timepicker code example ([#2342](https://github.com/blackbaud/skyux/issues/2342)) ([9904892](https://github.com/blackbaud/skyux/commit/990489268aeda6df75b60b5325ebc9cd1b4a59a8))
* **components/forms:** make `headingLevel` optional for checkbox and radio group components ([#2344](https://github.com/blackbaud/skyux/issues/2344)) ([9da98c2](https://github.com/blackbaud/skyux/commit/9da98c202225fefcb4ca65065396c8e15f797e96))
* **components/phone-field:** update phone field code example ([#2343](https://github.com/blackbaud/skyux/issues/2343)) ([f30a2ea](https://github.com/blackbaud/skyux/commit/f30a2ead5ec2ba979a1e897b02d35848e2b4758d))

## [10.22.0](https://github.com/blackbaud/skyux/compare/10.21.1...10.22.0) (2024-06-03)


### Features

* **components/datetime:** update date range picker code example ([#2336](https://github.com/blackbaud/skyux/issues/2336)) ([de7a443](https://github.com/blackbaud/skyux/commit/de7a443b143f9c1b8704b8b6be6815a6e952665c))
* **components/forms:** add field group code example ([#2331](https://github.com/blackbaud/skyux/issues/2331)) ([782e43e](https://github.com/blackbaud/skyux/commit/782e43eb7c0286ab744af0679c3f57f6b46bf1bc))
* **components/forms:** update toggle switch code example ([#2333](https://github.com/blackbaud/skyux/issues/2333)) ([29d0c83](https://github.com/blackbaud/skyux/commit/29d0c8385543dc28e9b00e9b623a9b83879deb43))
* **components/lookup:** update country field code example ([#2340](https://github.com/blackbaud/skyux/issues/2340)) ([470c254](https://github.com/blackbaud/skyux/commit/470c254ce7421257cf560461651a22ced379a4ac))
* **components/omnibar-interop:** add disabled to omnibar ready args ([#2339](https://github.com/blackbaud/skyux/issues/2339)) ([df7c746](https://github.com/blackbaud/skyux/commit/df7c746e631bebf7003835c8c54fd9726e7b8d3e))
* **components/text-editor:** update code examples with new form field features ([#2337](https://github.com/blackbaud/skyux/issues/2337)) ([4fffc70](https://github.com/blackbaud/skyux/commit/4fffc7026a9c1e2b6a08edaf4b296ead9ff80871))


### Bug Fixes

* **components/ag-grid:** lookup renderer should use `descriptorProperty` ([#2335](https://github.com/blackbaud/skyux/issues/2335)) ([8780ae2](https://github.com/blackbaud/skyux/commit/8780ae2bdc93e81ee7edce4ca66ebdffd85ca2ac))
* **components/ag-grid:** prevent data-grid layout shift when focusing on a cell ([#2334](https://github.com/blackbaud/skyux/issues/2334)) ([cd69f77](https://github.com/blackbaud/skyux/commit/cd69f770bcda1ed671b2a60e4d529b6096dc901d))
* **components/popovers:** allow taller dropdowns in small viewports ([#2341](https://github.com/blackbaud/skyux/issues/2341)) ([48d0c31](https://github.com/blackbaud/skyux/commit/48d0c3114818f24f55155b4a18626e0b7f42041a))

## [10.21.1](https://github.com/blackbaud/skyux/compare/10.21.0...10.21.1) (2024-05-23)


### Bug Fixes

* **components/lookup:** search emits a change event when set back to previous text after the value is cleared via the input binding ([#2330](https://github.com/blackbaud/skyux/issues/2330)) ([18ec7aa](https://github.com/blackbaud/skyux/commit/18ec7aaf616759f26885c14bbe0725aab3de5161))
* **components/phone-field:** phone field hint text uses an example number instead of an example format ([#2328](https://github.com/blackbaud/skyux/issues/2328)) ([a291f47](https://github.com/blackbaud/skyux/commit/a291f47c82385983ca603b6335b119f33be3b003))

## [10.21.0](https://github.com/blackbaud/skyux/compare/10.20.0...10.21.0) (2024-05-23)


### Features

* **components/datetime:** add `helpKey` input to date range picker ([#2327](https://github.com/blackbaud/skyux/issues/2327)) ([92e45ab](https://github.com/blackbaud/skyux/commit/92e45abd53bde88ab48f358d175d6ca52e6bf161))
* **components/forms:** add `helpKey` input to toggle switch ([#2325](https://github.com/blackbaud/skyux/issues/2325)) ([2147350](https://github.com/blackbaud/skyux/commit/2147350fe949cebb06d50f84a2ba6a5c0b1eb7d1))
* **components/indicators:** add illustration component ([#2316](https://github.com/blackbaud/skyux/issues/2316)) ([2c3aa59](https://github.com/blackbaud/skyux/commit/2c3aa597f4d384af7a8b0f905f748728e8abac60))

## [10.20.0](https://github.com/blackbaud/skyux/compare/10.19.0...10.20.0) (2024-05-22)


### Features

* **components/datetime:** date range picker announces required state to screen readers ([#2311](https://github.com/blackbaud/skyux/issues/2311)) ([fad3a48](https://github.com/blackbaud/skyux/commit/fad3a48400fc2940acb32fb43f5bde84e5edbd70))
* **components/forms:** add `helpKey` input to radio button and group ([#2324](https://github.com/blackbaud/skyux/issues/2324)) ([35af91d](https://github.com/blackbaud/skyux/commit/35af91df8ec10e226ea6646813963cdc6b69608d))
* **components/forms:** add headingLevel and headingStyle inputs to checkbox group ([#2322](https://github.com/blackbaud/skyux/issues/2322)) ([6e61b0d](https://github.com/blackbaud/skyux/commit/6e61b0de3af825d8f439f47e8faacc1612eacd27))

## [10.19.0](https://github.com/blackbaud/skyux/compare/10.18.0...10.19.0) (2024-05-22)


### Features

* **components/forms:** add `helpKey` input to checkbox and checkbox group ([#2315](https://github.com/blackbaud/skyux/issues/2315)) ([a5eb6a0](https://github.com/blackbaud/skyux/commit/a5eb6a07af66166f769e24ea51ba4545e4a9b5bc))
* **components/forms:** add `helpKey` input to file attachment ([#2313](https://github.com/blackbaud/skyux/issues/2313)) ([22d6c20](https://github.com/blackbaud/skyux/commit/22d6c207fdf822a1270597cd411989bdf74feb84))
* **components/forms:** add semantic and styling header inputs to radio group ([#2319](https://github.com/blackbaud/skyux/issues/2319)) ([14c1952](https://github.com/blackbaud/skyux/commit/14c1952e23db1dd69311b768e472b4e2b13985a8))
* **components/text-editor:** add `helpKey` to text editor  ([#2320](https://github.com/blackbaud/skyux/issues/2320)) ([bc60335](https://github.com/blackbaud/skyux/commit/bc60335a452916110cd099a2aa3d9d5f7a8461dd))


### Bug Fixes

* **components/autonumeric:** cleanup autonumeric instance ([#2318](https://github.com/blackbaud/skyux/issues/2318)) ([4efd361](https://github.com/blackbaud/skyux/commit/4efd3618c1d427a13da53d8faee1f64039259874))
* **components/forms:** change field group, checkbox group, and radio group label inputs to heading inputs ([#2321](https://github.com/blackbaud/skyux/issues/2321)) ([0543b70](https://github.com/blackbaud/skyux/commit/0543b7070c162501b370ab2e74f997ecffd3c65b))

## [10.18.0](https://github.com/blackbaud/skyux/compare/10.17.0...10.18.0) (2024-05-17)


### Features

* **components/forms:** add `helpKey` input to field group ([#2308](https://github.com/blackbaud/skyux/issues/2308)) ([a1065fb](https://github.com/blackbaud/skyux/commit/a1065fb226d0257e91e4c92f3807642085454b42))
* **components/forms:** add `helpKey` input to input box ([#2301](https://github.com/blackbaud/skyux/issues/2301)) ([83a1111](https://github.com/blackbaud/skyux/commit/83a11113c23a26caed28513b855de5ffba68d63c))


### Bug Fixes

* **components/ag-grid:** compact cell text wrapping ([#2304](https://github.com/blackbaud/skyux/issues/2304)) ([a56061b](https://github.com/blackbaud/skyux/commit/a56061b9143c5fa944934ba7a3b7354425b77a2c))

## [10.17.0](https://github.com/blackbaud/skyux/compare/10.16.0...10.17.0) (2024-05-16)


### Features

* **components/forms:** remove preview tags from single file attachment inputs ([#2309](https://github.com/blackbaud/skyux/issues/2309)) ([5569157](https://github.com/blackbaud/skyux/commit/55691579843d0cd7c9af4ad63d8308423eea5919))

## [10.16.0](https://github.com/blackbaud/skyux/compare/10.15.0...10.16.0) (2024-05-16)


### Features

* **components/forms:** update single file attachment code examples to use preview features ([#2307](https://github.com/blackbaud/skyux/issues/2307)) ([c6cab25](https://github.com/blackbaud/skyux/commit/c6cab258b5db6430cfaff96ad8814dbdb1588821))


### Bug Fixes

* **components/lookup:** search emits a change event when set back to previous text after the clear button is clicked ([#2305](https://github.com/blackbaud/skyux/issues/2305)) ([83a217f](https://github.com/blackbaud/skyux/commit/83a217f00ffc586a14772af95054e01a66ee9f99))

## [10.15.0](https://github.com/blackbaud/skyux/compare/10.14.0...10.15.0) (2024-05-10)


### Features

* **components/core:** make `SkyHelpService` optional ([#2302](https://github.com/blackbaud/skyux/issues/2302)) ([57bd7ea](https://github.com/blackbaud/skyux/commit/57bd7eae055ea9ea8f8d41daab4a2942a3331b38))

## [10.14.0](https://github.com/blackbaud/skyux/compare/10.13.0...10.14.0) (2024-05-10)


### Features

* **components/ag-grid:** compact option ([#2237](https://github.com/blackbaud/skyux/issues/2237)) ([b85f217](https://github.com/blackbaud/skyux/commit/b85f2178ddd12d2dac5c71305d813560930d9fe8))
* **components/forms:** add `helpKey` input to single file attachment ([#2300](https://github.com/blackbaud/skyux/issues/2300)) ([1226c6a](https://github.com/blackbaud/skyux/commit/1226c6a10bfb70b0357c1b3609ff650d2666b441))
* **components/popovers:** keyboard navigation for popovers with interactable content ([#2294](https://github.com/blackbaud/skyux/issues/2294)) ([ecf744f](https://github.com/blackbaud/skyux/commit/ecf744f92e5d7237a505e2d5d27d6d37e98ce120))


### Bug Fixes

* **components/forms:** add separate messages for different datepicker errors ([#2296](https://github.com/blackbaud/skyux/issues/2296)) ([c88d754](https://github.com/blackbaud/skyux/commit/c88d7547115a6af7f9eb405ead884b6224a0715e))
* **components/forms:** implement `Validator` in the checkbox component to check required state ([#2297](https://github.com/blackbaud/skyux/issues/2297)) ([28145c2](https://github.com/blackbaud/skyux/commit/28145c23835892add19be31b0a4887ddb730a7f8))

## [10.13.0](https://github.com/blackbaud/skyux/compare/10.12.0...10.13.0) (2024-05-08)


### Features

* **components/core:** add `SkyHelpService` for displaying global help ([#2291](https://github.com/blackbaud/skyux/issues/2291)) ([1af0565](https://github.com/blackbaud/skyux/commit/1af056534003714272220a243cf9eedebd5e4c2e))
* **components/text-editor:** add help inline to text editor ([#2270](https://github.com/blackbaud/skyux/issues/2270)) ([97e989b](https://github.com/blackbaud/skyux/commit/97e989ba9661eea90e2c7368f355fa11e184d104))


### Bug Fixes

* **components/ag-grid:** enable `enableCellTextSelection` option ([#2292](https://github.com/blackbaud/skyux/issues/2292)) ([92d3184](https://github.com/blackbaud/skyux/commit/92d318481b021b36e6413164f7cb64c45b79556d))
* **components/datetime:** date range picker only shows datepicker hint text when appropriate ([#2278](https://github.com/blackbaud/skyux/issues/2278)) ([fe12227](https://github.com/blackbaud/skyux/commit/fe122276f4e01ae6d609966affb8ff2ce8c7bc64))

## [10.12.0](https://github.com/blackbaud/skyux/compare/10.11.0...10.12.0) (2024-05-07)


### Features

* **components/datetime:** add stacked input to date range picker ([#2285](https://github.com/blackbaud/skyux/issues/2285)) ([8fe2a45](https://github.com/blackbaud/skyux/commit/8fe2a45ea43056d65d1989568356d16d72d26a4e))
* **components/forms:** add help inline inputs to radio group ([#2276](https://github.com/blackbaud/skyux/issues/2276)) ([f7d860d](https://github.com/blackbaud/skyux/commit/f7d860d80393b439dbe06845acb99d1662501087))
* **components/forms:** add stacked input to checkbox ([#2283](https://github.com/blackbaud/skyux/issues/2283)) ([cfffda2](https://github.com/blackbaud/skyux/commit/cfffda209e1a478357560cc3adcec9cb96935c14))
* **components/forms:** add stacked input to file attachment component ([#2286](https://github.com/blackbaud/skyux/issues/2286)) ([de82ddd](https://github.com/blackbaud/skyux/commit/de82ddd61ab97c08dc0aa4b91a8dd3e8068a48cf))
* **components/forms:** add stacked input to radio group ([#2288](https://github.com/blackbaud/skyux/issues/2288)) ([b39f26e](https://github.com/blackbaud/skyux/commit/b39f26e2299da4de8233cdecc4926c013898c6e4))
* **components/forms:** add stacked input to single file attachment ([#2287](https://github.com/blackbaud/skyux/issues/2287)) ([aed7b8c](https://github.com/blackbaud/skyux/commit/aed7b8c7abc449063d2bdd5fb334db5374ad0cde))
* **components/packages:** configure commonjs dependencies ([#2280](https://github.com/blackbaud/skyux/issues/2280)) ([1fd31ff](https://github.com/blackbaud/skyux/commit/1fd31ff2691a977d1a953870b9b4f91617f16aa4))
* **components/packages:** schematic for ag-grid styles ([#2281](https://github.com/blackbaud/skyux/issues/2281)) ([5b3110c](https://github.com/blackbaud/skyux/commit/5b3110c1da05a4270dad197885cbef9b5532ce63))
* **components/text-editor:** add stacked input to text editor ([#2289](https://github.com/blackbaud/skyux/issues/2289)) ([fc0f740](https://github.com/blackbaud/skyux/commit/fc0f740811af1f381d12d2e26d9e26037dfe847c))


### Bug Fixes

* **components/forms:** move radio help key outside label ([#2282](https://github.com/blackbaud/skyux/issues/2282)) ([a7b5941](https://github.com/blackbaud/skyux/commit/a7b594164d09e73195df8fd0d411854cdfecdecf))
* **components/text-editor:** add asterisk to label when field is required ([#2275](https://github.com/blackbaud/skyux/issues/2275)) ([0143a56](https://github.com/blackbaud/skyux/commit/0143a560463cb3541d44d86e0c4e91c79a2880d6))
* **sdk/eslint-config:** update `eslint-plugin-deprecation` dependency ([#2279](https://github.com/blackbaud/skyux/issues/2279)) ([bf75976](https://github.com/blackbaud/skyux/commit/bf75976a37b0d15e71bed2ac72519fbf9fdd9e13))

## [10.11.0](https://github.com/blackbaud/skyux/compare/10.10.0...10.11.0) (2024-05-06)


### Features

* **components/forms:** add help inline inputs to radio button ([#2271](https://github.com/blackbaud/skyux/issues/2271)) ([9329f9a](https://github.com/blackbaud/skyux/commit/9329f9abf30c0eeee0d81df6471c54bb17607d05))


### Bug Fixes

* **components/forms:** add error styling to checkboxes ([#2277](https://github.com/blackbaud/skyux/issues/2277)) ([c67219a](https://github.com/blackbaud/skyux/commit/c67219ad9dcb489855fc4fa39b83bd066540cb83))
* **components/layout:** box sets the internal content info provider only on the box controls ([#2273](https://github.com/blackbaud/skyux/issues/2273)) ([76fe83a](https://github.com/blackbaud/skyux/commit/76fe83a59cecdab2e261c8da81258fc8c900e64c))

## [10.10.0](https://github.com/blackbaud/skyux/compare/10.9.0...10.10.0) (2024-05-03)


### Features

* **components/colorpicker:** add help inline inputs to colorpicker ([#2272](https://github.com/blackbaud/skyux/issues/2272)) ([7587d98](https://github.com/blackbaud/skyux/commit/7587d98e6a72bcb1bca6edaaba00c39daac93101))
* **components/datetime:** add help inline inputs to date range picker ([#2261](https://github.com/blackbaud/skyux/issues/2261)) ([3ee13f1](https://github.com/blackbaud/skyux/commit/3ee13f182d6e560e2a6101f4806f2898bc76ec42))
* **components/forms:** add help inline popover to file attachment ([#2263](https://github.com/blackbaud/skyux/issues/2263)) ([409c9e3](https://github.com/blackbaud/skyux/commit/409c9e3337aa832d7ec8bd7a60ade7ca0fcf70ae))
* **components/forms:** add help inline to toggle switch ([#2262](https://github.com/blackbaud/skyux/issues/2262)) ([45a26d9](https://github.com/blackbaud/skyux/commit/45a26d9978b348390f49dcde143d460e7af14855))


### Bug Fixes

* **code-examples:** update single fite attachment examples to only allow data urls ([#2264](https://github.com/blackbaud/skyux/issues/2264)) ([1267c50](https://github.com/blackbaud/skyux/commit/1267c50c8067284ee0a6c1bffe3e139e72163f07))
* **components/ag-grid:** unable to edit currency cell ([#2266](https://github.com/blackbaud/skyux/issues/2266)) ([0a18b58](https://github.com/blackbaud/skyux/commit/0a18b58fdb04d0af0f30f40e33717a44c6cdab50))
* **components/modals:** skyConfirmTestingService verify custom button configurations ([#2267](https://github.com/blackbaud/skyux/issues/2267)) ([8047f58](https://github.com/blackbaud/skyux/commit/8047f587ead08adbf50397aa6d5da16c66462833))

## [10.9.0](https://github.com/blackbaud/skyux/compare/10.8.0...10.9.0) (2024-04-29)


### Features

* **components/forms:** add `hintText` to radio group component ([#2255](https://github.com/blackbaud/skyux/issues/2255)) ([39a2cf7](https://github.com/blackbaud/skyux/commit/39a2cf750a9ba657b1c6c9b50ef5e0a0dd95e3f0))
* **components/forms:** add help inline to field group ([#2259](https://github.com/blackbaud/skyux/issues/2259)) ([ba09d9f](https://github.com/blackbaud/skyux/commit/ba09d9f0fa73cc350af905fc934d9aecc6490f23))
* **components/forms:** add hint text to checkbox group component ([#2252](https://github.com/blackbaud/skyux/issues/2252)) ([3ec98a0](https://github.com/blackbaud/skyux/commit/3ec98a0573db352ee6cf96d75629d85331511ddd))
* **components/forms:** require labelText for form field components in field group ([#2253](https://github.com/blackbaud/skyux/issues/2253)) ([713ece7](https://github.com/blackbaud/skyux/commit/713ece729a09e18f1e3f2210f03663b8c990e410))
* **components/text-editor:** add hint text to text editor component ([#2257](https://github.com/blackbaud/skyux/issues/2257)) ([16a6ffd](https://github.com/blackbaud/skyux/commit/16a6ffd3ca568fc8e2eab0a2b52ac5cea0acac50))


### Bug Fixes

* **components/forms:** apply file drop margin fix to responsive containers ([#2260](https://github.com/blackbaud/skyux/issues/2260)) ([2e4fe36](https://github.com/blackbaud/skyux/commit/2e4fe36c4628abbd9377380fbbff47f4fed66c4d))

## [10.8.0](https://github.com/blackbaud/skyux/compare/10.7.0...10.8.0) (2024-04-26)


### Features

* **components/forms:** add `hintText` to checkbox component ([#2248](https://github.com/blackbaud/skyux/issues/2248)) ([3f11064](https://github.com/blackbaud/skyux/commit/3f11064af150dbef6f3bc327a377841fa58beda3))
* **components/forms:** add `hintText` to radio button component ([#2249](https://github.com/blackbaud/skyux/issues/2249)) ([4a6dc2f](https://github.com/blackbaud/skyux/commit/4a6dc2f45ace2a5698af4c0b0aa7cd90b788483f))
* **components/forms:** add help inline inputs to checkbox ([#2247](https://github.com/blackbaud/skyux/issues/2247)) ([417b713](https://github.com/blackbaud/skyux/commit/417b713a2420ecb7e6cdf92cc68b8608fb4bec4d))
* **components/forms:** add help inline inputs to checkbox group ([#2251](https://github.com/blackbaud/skyux/issues/2251)) ([dec6bdb](https://github.com/blackbaud/skyux/commit/dec6bdb4272643c1b9b243fffb7c1d7b8cae4985))
* **components/forms:** add hint text to field group component ([#2242](https://github.com/blackbaud/skyux/issues/2242)) ([fdd56d9](https://github.com/blackbaud/skyux/commit/fdd56d9e26cdaaa47762728d28fa2306116d7e38))
* **components/forms:** add hintText to file attachment ([c375bec](https://github.com/blackbaud/skyux/commit/c375bec14ed47cba149919bc8ce2c438ba275656))


### Bug Fixes

* **components/forms:** fix hint text preview tag ([#2250](https://github.com/blackbaud/skyux/issues/2250)) ([1b9d200](https://github.com/blackbaud/skyux/commit/1b9d200de8fc2a80bf0483c93f343591ce63792e))
* **components/forms:** restore spacing between file attachment action buttons in mobile size ([#2244](https://github.com/blackbaud/skyux/issues/2244)) ([700fb48](https://github.com/blackbaud/skyux/commit/700fb48f7abd5b6f26a688e95c88f631e990a497))
* **components/packages:** ignore `.nx/cache` directory ([#2254](https://github.com/blackbaud/skyux/issues/2254)) ([bef97c5](https://github.com/blackbaud/skyux/commit/bef97c5f2ec3d1ef609574e3b7fae3dac5b847c1))
* **components/text-editor:** rich text display handles being cleared and then set back to the original text ([#2245](https://github.com/blackbaud/skyux/issues/2245)) ([52e2ee9](https://github.com/blackbaud/skyux/commit/52e2ee92af90e2878c9717fd1a759d4aa4d14945))

## [10.7.0](https://github.com/blackbaud/skyux/compare/10.6.2...10.7.0) (2024-04-16)


### Features

* add support for @angular/core@17.3.4 and ng2-dragula@5.1.0 ([#2239](https://github.com/blackbaud/skyux/issues/2239)) ([be45098](https://github.com/blackbaud/skyux/commit/be45098c9655784c7645192db7b6da58890a28ed))
* **components/datetime:** add hint text input to date range picker ([#2231](https://github.com/blackbaud/skyux/issues/2231)) ([644fc48](https://github.com/blackbaud/skyux/commit/644fc48f954c4b0efe09f34ce272877fc56e0246))
* **components/forms:** add help inline popover to single file attachment ([#2205](https://github.com/blackbaud/skyux/issues/2205)) ([1fee6aa](https://github.com/blackbaud/skyux/commit/1fee6aa9bf6d3e2de971451e2840b8c7d9da1f1f))
* **components/theme:** upgrade icons library to 7.1.0 ([#2238](https://github.com/blackbaud/skyux/issues/2238)) ([f0fd6d4](https://github.com/blackbaud/skyux/commit/f0fd6d47bd6246b0bc7c4e9b86f598dc158d5331))


### Bug Fixes

* **components/data-manager:** mark property `viewkeeperClasses` on the `SkyDataManagerService` as internal ([#2240](https://github.com/blackbaud/skyux/issues/2240)) ([e96a650](https://github.com/blackbaud/skyux/commit/e96a6507fa960a14b661e4c83a4bf800efbefca5))
* **components/forms:** multi file attachment announces required state to screen readers ([#2235](https://github.com/blackbaud/skyux/issues/2235)) ([26ec91c](https://github.com/blackbaud/skyux/commit/26ec91ce2e215ec9e877f8e29057cdb4db2480d0))
* **components/lists:** update modern active filter button colors to match design guidelines ([#2234](https://github.com/blackbaud/skyux/issues/2234)) ([47fe7a4](https://github.com/blackbaud/skyux/commit/47fe7a4933b9361a3e5dab4e34cf2d4f51c3144d))

## [10.6.2](https://github.com/blackbaud/skyux/compare/10.6.1...10.6.2) (2024-04-12)


### Bug Fixes

* **code-examples:** set component selector for modal and confirm controller demos ([#2232](https://github.com/blackbaud/skyux/issues/2232)) ([2e3fd22](https://github.com/blackbaud/skyux/commit/2e3fd220fb016b8d33ca7aaa1eed658df84525cf))

## [10.6.1](https://github.com/blackbaud/skyux/compare/10.6.0...10.6.1) (2024-04-11)


### Bug Fixes

* **code-examples:** move spec that uses SkyConfirmTestingController to another code example ([#2227](https://github.com/blackbaud/skyux/issues/2227)) ([2ba3bff](https://github.com/blackbaud/skyux/commit/2ba3bff628076234eab2833d8bc5f05416bd26c8))
* **code-examples:** move spec that uses SkyModalTestingController to another code example ([#2230](https://github.com/blackbaud/skyux/issues/2230)) ([f9954a6](https://github.com/blackbaud/skyux/commit/f9954a67274278e6daa6dd3d352dff75ba2ffbb9))
* **components/forms:** radio group labels include an asterisk when the radio group is required ([#2228](https://github.com/blackbaud/skyux/issues/2228)) ([94fdf14](https://github.com/blackbaud/skyux/commit/94fdf14df7ab0a38f864fe939f6cbb3ada39052d))
* **components/modals:** throw when calling `SkyConfirmTestingController.close` with an invalid action ([#2226](https://github.com/blackbaud/skyux/issues/2226)) ([b0b554f](https://github.com/blackbaud/skyux/commit/b0b554facb11f8bcba1b29081b6cc024ddf91a43))

## [10.6.0](https://github.com/blackbaud/skyux/compare/10.5.0...10.6.0) (2024-04-11)


### Features

* **components/theme:** environment provider for modern theme ([#2217](https://github.com/blackbaud/skyux/issues/2217)) ([d028fd0](https://github.com/blackbaud/skyux/commit/d028fd02a68f10a3d6b76adbafe4a7543ab4c053))


### Bug Fixes

* **components/forms:** checkbox group announces required state to screen readers ([#2220](https://github.com/blackbaud/skyux/issues/2220)) ([c580260](https://github.com/blackbaud/skyux/commit/c5802604c069a94c924c74128f1448a9be9d80a0))
* **components/forms:** single file attachment announces required state to screen readers ([#2218](https://github.com/blackbaud/skyux/issues/2218)) ([71a549e](https://github.com/blackbaud/skyux/commit/71a549ee6c31c9b5c8d10a7e73d73b7beaad26f5))
* **components/modals:** keep absolutely positioned background elements visible ([#2219](https://github.com/blackbaud/skyux/issues/2219)) ([#2223](https://github.com/blackbaud/skyux/issues/2223)) ([17e8b87](https://github.com/blackbaud/skyux/commit/17e8b8756eb2a308d0ec566e193730473d36dc34))
* **components/modals:** set confirm type to "OK" by default ([#2224](https://github.com/blackbaud/skyux/issues/2224)) ([d63f3e9](https://github.com/blackbaud/skyux/commit/d63f3e9600a4a256b23f0d1cd79c7e78c4cf8bb5))

## [9.30.7](https://github.com/blackbaud/skyux/compare/9.30.6...9.30.7) (2024-04-10)


### Bug Fixes

* **components/modals:** keep absolutely positioned background elements visible ([#2219](https://github.com/blackbaud/skyux/issues/2219)) ([a2bddfb](https://github.com/blackbaud/skyux/commit/a2bddfbddaa1200a1aa9ecb301ddd3a6bacf0028))

## [10.5.0](https://github.com/blackbaud/skyux/compare/10.4.0...10.5.0) (2024-04-10)


### Features

* **components/modals:** add `SkyModalTestingController` to mock modals in tests ([#2162](https://github.com/blackbaud/skyux/issues/2162)) ([11a750c](https://github.com/blackbaud/skyux/commit/11a750cdfd74fc0f9dcf033dfb8969d27cef0ed6))

## [10.4.0](https://github.com/blackbaud/skyux/compare/10.3.0...10.4.0) (2024-04-05)


### Features

* **components/forms:** add `hintText` input to multi file attachment component ([#2211](https://github.com/blackbaud/skyux/issues/2211)) ([e4a7ae4](https://github.com/blackbaud/skyux/commit/e4a7ae45f1d368ae9105905015d65730e71119cc))
* **components/forms:** add heading semantic and styling inputs to field group ([#2214](https://github.com/blackbaud/skyux/issues/2214)) ([ee882bc](https://github.com/blackbaud/skyux/commit/ee882bc7376c373bc76858fa3c9fc234bea30e97))

## [10.3.0](https://github.com/blackbaud/skyux/compare/10.2.0...10.3.0) (2024-04-05)


### Features

* **components/forms:** add field group component ([#2212](https://github.com/blackbaud/skyux/issues/2212)) ([7382cd2](https://github.com/blackbaud/skyux/commit/7382cd27655d754010ca0ca044a67aa36397c8fa))


### Bug Fixes

* **components/forms:** input box uses "disabled" styles when child form control is disabled ([#2203](https://github.com/blackbaud/skyux/issues/2203)) ([2562083](https://github.com/blackbaud/skyux/commit/2562083d23f741ce3e1bcfc9061dd90b3f512a8c))
* **components/text-editor:** accessibility attributes are properly set on the editor element ([#2208](https://github.com/blackbaud/skyux/issues/2208)) ([2795493](https://github.com/blackbaud/skyux/commit/27954933f590c829889096513e574218756c87d3))
* documentation for inputs with argument objects is generated correctly ([#2209](https://github.com/blackbaud/skyux/issues/2209)) ([8c3706b](https://github.com/blackbaud/skyux/commit/8c3706bc6cb2ce5d2c0812601c1c3dddf92b72bc))

## [10.2.0](https://github.com/blackbaud/skyux/compare/10.1.0...10.2.0) (2024-04-04)


### Features

* **components/datetime:** add startAtDate to specify a date when the calendar initially opens ([#2207](https://github.com/blackbaud/skyux/issues/2207)) Thanks @Blackbaud-JamesZhang ([2645d98](https://github.com/blackbaud/skyux/commit/2645d9831d5cda8d209e8a861fbc65f3c9df7380))
* **components/forms:** add form errors to file drop ([#2201](https://github.com/blackbaud/skyux/issues/2201)) ([7626c23](https://github.com/blackbaud/skyux/commit/7626c23ceda9b812cb60f64f7d66e83dbc502093))


### Bug Fixes

* **components/indicators:** adjust stacked icon position ([#2200](https://github.com/blackbaud/skyux/issues/2200)) ([aaa56ec](https://github.com/blackbaud/skyux/commit/aaa56ec1e4565b53b865167b1a8025705cf2aaec))

## [10.1.0](https://github.com/blackbaud/skyux/compare/10.0.0...10.1.0) (2024-04-01)


### Features

* **components/forms:** add checkbox group component ([#2177](https://github.com/blackbaud/skyux/issues/2177)) ([b634dbd](https://github.com/blackbaud/skyux/commit/b634dbd6e405b7dfcc1022a9ed975c514afa5581))
* **components/forms:** add labelText and labelHidden preview inputs to multi file attachment component ([#2169](https://github.com/blackbaud/skyux/issues/2169)) ([6e46475](https://github.com/blackbaud/skyux/commit/6e464757a6e7742c4470030d97b7026df0f31902))
* **components/forms:** add radio labelText input and deprecate old labels ([#2168](https://github.com/blackbaud/skyux/issues/2168)) ([9e4e211](https://github.com/blackbaud/skyux/commit/9e4e21153164ae0d519e8e78966a6e3a54ec5831))
* **components/text-editor:** text editor form errors and error styling ([#2193](https://github.com/blackbaud/skyux/issues/2193)) ([30b20cd](https://github.com/blackbaud/skyux/commit/30b20cdf9a2fb2bc08e9a74846df7c4aa8256e81))


### Bug Fixes

* **components/forms:** file sizes use powers of two to calculate KB, MB, and GB ([#2189](https://github.com/blackbaud/skyux/issues/2189)) ([e83aaea](https://github.com/blackbaud/skyux/commit/e83aaea7d4a0e7111e5d26989694a8eafdfc20c1))
* **components/phone-field:** phone field hint text uses generic characters to display the phone number format ([#2190](https://github.com/blackbaud/skyux/issues/2190)) ([4b0efb6](https://github.com/blackbaud/skyux/commit/4b0efb63fe3f489efffb2a7387b1d0c05ee77153))
* **sdk/testing:** allow fieldsets with radiogroup role during accessibility testing ([#2192](https://github.com/blackbaud/skyux/issues/2192)) ([#2195](https://github.com/blackbaud/skyux/issues/2195)) ([9402154](https://github.com/blackbaud/skyux/commit/9402154504dd954aa711ddc7809d8b369cf3bcc2))

## [9.30.6](https://github.com/blackbaud/skyux/compare/9.30.5...9.30.6) (2024-03-28)


### Bug Fixes

* **sdk/testing:** allow fieldsets with radiogroup role during accessibility testing ([#2192](https://github.com/blackbaud/skyux/issues/2192)) ([6cdc23f](https://github.com/blackbaud/skyux/commit/6cdc23fcfa55fb7635a3a870c0a5cf14952b36c5))

## [9.30.5](https://github.com/blackbaud/skyux/compare/9.30.4...9.30.5) (2024-03-26)


### Bug Fixes

* **components/phone-field:** add change detection for input only events ([#2166](https://github.com/blackbaud/skyux/issues/2166)) ([784b641](https://github.com/blackbaud/skyux/commit/784b641e998cdb5e285e7a5d3e6bcfcfc6000c8f))

## [10.0.0](https://github.com/blackbaud/skyux/compare/10.0.0-rc.1...10.0.0) (2024-03-26)


### ⚠ BREAKING CHANGES

* Added support for Angular 17 and removed support for Angular 16
* The @skyux/http library was only used by internal Blackbaud developers and has been removed from the public repo.
* **components/ag-grid:** Add support for AG Grid 31.1.1 and remove support for AG Grid below 31.1.1.
* **components/ag-grid:** Data Grids will now allow text selection by default when range selection is not enabled.
* **components/datetime:** date range service provided in root ([#2096](https://github.com/blackbaud/skyux/issues/2096))
* **components/datetime:** The placeholder text for the expected datepicker date format has moved to the hint text of wrapping input box components. This hint text will appear before any hint text specified on the wrapping input box. Consumers should ensure that all datepicker components are wrapped in an input box component and that the input box's labelText input is specified to ensure proper accessibility labels.
* **components/forms:** Calls to `SkyInputBoxHarness.queryHarness`, `SkyRepeaterItemHarness.queryHarness`, `SkyLookupHarness.queryHarness`, and `SkyPopoverContentHarness.queryHarness` will now throw an error if a child harness cannot be found. An `update` schematic will replace existing `queryHarness` calls with `queryHarnessOrNull` to avoid breaking existing tests. Thanks @isaacaggrey!
* **components/modals:** The `SkyConfirmInstance`'s `closed` property has been changed to an `Observable<SkyConfirmCloseEventArgs>`. This change drives consistency throughout the SKY UX libraries and allows consumers to chain observables together when appropriate. Consumers who are constructing `SkyConfirmInstance` objects or call the `closed` property's `emit` function will need to update their code to no longer trigger the `closed` event directly.
* **components/tabs:** The `sky-tab` component's `tabIndex` input clashes with the native HTML `tabindex` attribute, so `tabIndex` has been renamed to `tabIndexValue`.
* **components/theme:** The new skyux-icons library contains an update to the file icon metadata that occludes a Font Awesome fallback icon in order to better align with design guidelines for icon use. This FA icon is no longer available for use when using a sky-icon component.
* **sdk/prettier-schematics:** Prettier 3 requires manually setting plugins in its configuration. This change will automatically add known plugins to `.prettierrc.json`, but there is a chance a plugin will be missed after the update.

### Features

* add Angular 17 support ([#1949](https://github.com/blackbaud/skyux/issues/1949)) ([6c6af7b](https://github.com/blackbaud/skyux/commit/6c6af7bbd72266cc8a7ded47301b66fa3faeffd8))
* update `intl-tel-input` and `google-libphonenumber` dependencies ([#2097](https://github.com/blackbaud/skyux/issues/2097)) ([accc87d](https://github.com/blackbaud/skyux/commit/accc87d97a95b29ca976cdb39a47f6ba2cdf5799))
* remove `@skyux/http` ([#2154](https://github.com/blackbaud/skyux/issues/2154)) ([d0d7d4c](https://github.com/blackbaud/skyux/commit/d0d7d4c72e47923310fe98856b1dc01477e36e98))
* add support for @angular/core@17.3.1 and axe-core@4.9.0 ([#2175](https://github.com/blackbaud/skyux/issues/2175)) ([a7bf9cc](https://github.com/blackbaud/skyux/commit/a7bf9cce2eb3f65b6feb493feae9ba3d1017a0e8))
* **components/ag-grid:** add support for AG Grid 30 ([#1993](https://github.com/blackbaud/skyux/issues/1993)) ([fcf47af](https://github.com/blackbaud/skyux/commit/fcf47af483e6c8d09e4454efa2fa3083b7ebb42f))
* **components/ag-grid:** add support for AG Grid 31 ([#2054](https://github.com/blackbaud/skyux/issues/2054)) ([8132edd](https://github.com/blackbaud/skyux/commit/8132eddce710596c61105e6087a3d08b4a539256))
* **components/ag-grid:** schematic for AG Grid 31 changes ([#2100](https://github.com/blackbaud/skyux/issues/2100)) ([aaad68e](https://github.com/blackbaud/skyux/commit/aaad68ef8235382ffe3a48fb8bcc66b72dd51aec))
* **components/ag-grid:** add hover style for header resize ([#2119](https://github.com/blackbaud/skyux/issues/2119)) ([03afd40](https://github.com/blackbaud/skyux/commit/03afd4007a987588c0eb547a431dff1af0381a0a))
* **components/ag-grid:** update header styles in modern to match `h4` ([#2133](https://github.com/blackbaud/skyux/issues/2133)) ([3b98638](https://github.com/blackbaud/skyux/commit/3b986382eaf93fb5682e31ae8e405e0ef607764b))
* **components/ag-grid:** support AG Grid 31.2.0 ([#2150](https://github.com/blackbaud/skyux/issues/2150)) ([a0112f5](https://github.com/blackbaud/skyux/commit/a0112f5f24e047cdab156262f77bae7d155edcfe))
* **components/ag-grid:** update grid api references ([#2170](https://github.com/blackbaud/skyux/issues/2170)) ([e793f8b](https://github.com/blackbaud/skyux/commit/e793f8bda71243356dc55d1dc79eb99afc34ead0))
* **components/autonumeric:** update `autonumeric` to `4.10.4` ([#1974](https://github.com/blackbaud/skyux/issues/1974)) ([06afbcf](https://github.com/blackbaud/skyux/commit/06afbcf120732db11688799ccb930d397b77d8f3))
* **components/datetime:** update `moment` to `2.30.1` ([#1975](https://github.com/blackbaud/skyux/issues/1975)) ([5fe13c8](https://github.com/blackbaud/skyux/commit/5fe13c881f2e6e64f9e823d52ebed604d57222ed))
* **components/forms:** `SkyComponentHarness.queryHarness` throws if child harness not found ([#2103](https://github.com/blackbaud/skyux/issues/2103)) ([c9fceb2](https://github.com/blackbaud/skyux/commit/c9fceb24f8c36475e0fb1cfbf03787f38da01147))
* **components/modals:** confirm instance uses an observable for the closed notification ([#2031](https://github.com/blackbaud/skyux/issues/2031)) ([3b8f975](https://github.com/blackbaud/skyux/commit/3b8f9757b8750cb65f5d3c507f11d3a6b5bb1d7d))
* **components/modals:** add `close` method to `SkyConfirmInstance` ([#2112](https://github.com/blackbaud/skyux/issues/2112)) ([4b792e3](https://github.com/blackbaud/skyux/commit/4b792e370fc1b8a24c22b33137cf70b676312dff))
* **components/modals:** add `SkyConfirmTestingController` to mock confirm dialogs in tests ([#2114](https://github.com/blackbaud/skyux/issues/2114)) ([2a0d514](https://github.com/blackbaud/skyux/commit/2a0d514d027cadd3c2ce8dd046325241dee806fe))
* **components/packages:** remove backward compatible stylesheets from prior migrations ([#2041](https://github.com/blackbaud/skyux/issues/2041)) ([a55abe7](https://github.com/blackbaud/skyux/commit/a55abe7bd68b3ecde404c85f534b97390b4083b2))
* **components/packages:** update axe-core if @skyux-sdk/testing installed ([#2030](https://github.com/blackbaud/skyux/issues/2030)) ([6ed4b7d](https://github.com/blackbaud/skyux/commit/6ed4b7d61c6d98ae5c38f80211660a3b8103320d))
* **components/phone-field:** phone format information moved to input box hint text ([#2061](https://github.com/blackbaud/skyux/issues/2061)) ([a9cf856](https://github.com/blackbaud/skyux/commit/a9cf856630865fd2c7ffa01a23eb4bee8cff0655))
* **components/text-editor:** update `dompurify` to `3.0.8` ([#1973](https://github.com/blackbaud/skyux/issues/1973)) ([81ff0bc](https://github.com/blackbaud/skyux/commit/81ff0bc67ee55a56b034bb3b4f41422ed2d91152))
* **components/text-editor:** add `labelText` input to text editor component ([#2139](https://github.com/blackbaud/skyux/issues/2139)) ([638f537](https://github.com/blackbaud/skyux/commit/638f5375ec7e942a9853de607a32020ab5300c9d))
* **components/theme:** update h4 and h5 styles in modern theme ([#2095](https://github.com/blackbaud/skyux/issues/2095)) ([eec1de3](https://github.com/blackbaud/skyux/commit/eec1de36c720f4d55ea7899080e5c6fe37a2574f))
* **components/theme:** update to icons library version 7 ([#2164](https://github.com/blackbaud/skyux/issues/2164)) ([701c70b](https://github.com/blackbaud/skyux/commit/701c70bcd4b2d9dd5b0cf6e80a70a8550d160559))
* **sdk/prettier-schematics:** add support for `prettier@3` ([#2053](https://github.com/blackbaud/skyux/issues/2053)) ([0131e05](https://github.com/blackbaud/skyux/commit/0131e05b5bfe434e737079ba6ccde26a7ae84292))

### Bug Fixes

* **components/ag-grid:** a11y test intermittently failing ([#2086](https://github.com/blackbaud/skyux/issues/2086)) ([203881f](https://github.com/blackbaud/skyux/commit/203881f1b8e268e1708aaab743ad5c2b1ef72dd9))
* **components/ag-grid:** additional AG Grid schematic changes ([#2070](https://github.com/blackbaud/skyux/issues/2070)) ([2006190](https://github.com/blackbaud/skyux/commit/2006190a458010265cb90befb01dc32143d4dd2d))
* **components/ag-grid:** check `isDestroyed` before grid api call ([#2080](https://github.com/blackbaud/skyux/issues/2080)) ([162c3c6](https://github.com/blackbaud/skyux/commit/162c3c61663ec3fcb3c31e9d800758ed4cd6297f))
* **components/ag-grid:** make row selector keyboard accessible ([#2134](https://github.com/blackbaud/skyux/issues/2134)) ([0881ce9](https://github.com/blackbaud/skyux/commit/0881ce9aca465c1a4b73be7d14531deabc155b4a))
* **components/packages:** standardize how schematics visit project files ([#1967](https://github.com/blackbaud/skyux/issues/1967)) ([#1970](https://github.com/blackbaud/skyux/issues/1970)) ([24d9190](https://github.com/blackbaud/skyux/commit/24d91903f34c5b83f107fbc454d071880be0849d))
* **components/packages:** skip deleting compat stylesheets if they don't exist ([#2077](https://github.com/blackbaud/skyux/issues/2077)) ([664fa57](https://github.com/blackbaud/skyux/commit/664fa57d366c7c15719ce7b15d246
* **components/phone-field:** add change detection for input only events ([#2166](https://github.com/blackbaud/skyux/issues/2166)) ([#2173](https://github.com/blackbaud/skyux/issues/2173)) ([0c3463a](https://github.com/blackbaud/skyux/commit/0c3463a81a3abb1af6e06980c25a63a58aa0a537))
* **components/tabs:** rename tabIndex to tabIndexValue ([#2090](https://github.com/blackbaud/skyux/issues/2090)) ([ff1a2be](https://github.com/blackbaud/skyux/commit/ff1a2befd3daa778138aa8deeb5710a9d4d93d72))
* **components/tabs:** don't apply negative margins to vertical tabsets and sectioned forms that do not use full modal ([#2110](https://github.com/blackbaud/skyux/issues/2110)) ([cff428e](https://github.com/blackbaud/skyux/commit/cff428ef20ee94110aacced27458723673b35562))
* **sdk/eslint-config:** downgrade `package-json` to `7.0.0` since it only works with ES modules ([#1985](https://github.com/blackbaud/skyux/issues/1985)) ([8b25942](https://github.com/blackbaud/skyux/commit/8b25942d1774d1f089ee5774f748c464facddb0d))

## [10.0.0-rc.1](https://github.com/blackbaud/skyux/compare/10.0.0-rc.0...10.0.0-rc.1) (2024-03-26)


### Features

* add support for @angular/core@17.3.1 and axe-core@4.9.0 ([#2175](https://github.com/blackbaud/skyux/issues/2175)) ([a7bf9cc](https://github.com/blackbaud/skyux/commit/a7bf9cce2eb3f65b6feb493feae9ba3d1017a0e8))
* **components/ag-grid:** update grid api references ([#2170](https://github.com/blackbaud/skyux/issues/2170)) ([e793f8b](https://github.com/blackbaud/skyux/commit/e793f8bda71243356dc55d1dc79eb99afc34ead0))


### Bug Fixes

* **components/ag-grid:** modify schematics after testing ([#2176](https://github.com/blackbaud/skyux/issues/2176)) ([a9fb61f](https://github.com/blackbaud/skyux/commit/a9fb61f981aa3302d4135b2bd261dde8b898fcde))
* **components/phone-field:** add change detection for input only events ([#2166](https://github.com/blackbaud/skyux/issues/2166)) ([#2173](https://github.com/blackbaud/skyux/issues/2173)) ([0c3463a](https://github.com/blackbaud/skyux/commit/0c3463a81a3abb1af6e06980c25a63a58aa0a537))

## [10.0.0-rc.0](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.7...10.0.0-rc.0) (2024-03-25)


### ⚠ BREAKING CHANGES

* **components/theme:** The new skyux-icons library contains an update to the file icon metadata that occludes a Font Awesome fallback icon in order to better align with design guidelines for icon use. This FA icon is no longer available for use when using a sky-icon component.

### Features

* **components/ag-grid:** additional schematics ([#2163](https://github.com/blackbaud/skyux/issues/2163)) ([85ff4fd](https://github.com/blackbaud/skyux/commit/85ff4fdbe00bd3534dadb3f740a368c6dc1b511c))
* **components/theme:** update to icons library version 7 ([#2164](https://github.com/blackbaud/skyux/issues/2164)) ([701c70b](https://github.com/blackbaud/skyux/commit/701c70bcd4b2d9dd5b0cf6e80a70a8550d160559))


### Bug Fixes

* **components/text-editor:** paste menu button works on browsers supporting the Clipboard API ([#2152](https://github.com/blackbaud/skyux/issues/2152)) ([#2159](https://github.com/blackbaud/skyux/issues/2159)) ([41c5d0e](https://github.com/blackbaud/skyux/commit/41c5d0e48b16b75e2b35f449285b64a4d8460b13))

## [9.30.4](https://github.com/blackbaud/skyux/compare/9.30.3...9.30.4) (2024-03-22)


### Bug Fixes

* **components/datetime:** update date-range-picker status when calculator changes ([#2153](https://github.com/blackbaud/skyux/issues/2153)) ([1a33b3c](https://github.com/blackbaud/skyux/commit/1a33b3cc3f5da15e8510efac3552fb30e0d3bf20))
* **components/text-editor:** paste menu button works on browsers supporting the Clipboard API ([#2152](https://github.com/blackbaud/skyux/issues/2152)) ([f653872](https://github.com/blackbaud/skyux/commit/f653872f7e30ae2c7ac63f85feaa6ba69a9670e7))

## [10.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.6...10.0.0-alpha.7) (2024-03-21)


### ⚠ BREAKING CHANGES

* The @skyux/http library was only used by internal Blackbaud developers and has been removed from the public repo.

### Features

* **components/ag-grid:** support AG Grid 31.2.0 ([#2150](https://github.com/blackbaud/skyux/issues/2150)) ([a0112f5](https://github.com/blackbaud/skyux/commit/a0112f5f24e047cdab156262f77bae7d155edcfe))
* remove `@skyux/http` ([#2154](https://github.com/blackbaud/skyux/issues/2154)) ([d0d7d4c](https://github.com/blackbaud/skyux/commit/d0d7d4c72e47923310fe98856b1dc01477e36e98))


### Bug Fixes

* **components/datetime:** update date-range-picker status when calculator changes ([#2153](https://github.com/blackbaud/skyux/issues/2153)) ([#2156](https://github.com/blackbaud/skyux/issues/2156)) ([05264c0](https://github.com/blackbaud/skyux/commit/05264c09a5f53948d10e66f356ff2728eb65d67b))
* **components/forms:** radio group uses a fieldset for accessibility grouping ([#2142](https://github.com/blackbaud/skyux/issues/2142)) ([#2145](https://github.com/blackbaud/skyux/issues/2145)) ([3752fe9](https://github.com/blackbaud/skyux/commit/3752fe9e64c744f32723f7a4d818402a511f0740))
* **components/tabs:** suppress indistinct values from sectioned form `indexChange` event ([#2147](https://github.com/blackbaud/skyux/issues/2147)) ([#2148](https://github.com/blackbaud/skyux/issues/2148)) ([7b2736c](https://github.com/blackbaud/skyux/commit/7b2736c9aca07f2dc16cf694f6e32716c0cb4f8a))

## [9.30.3](https://github.com/blackbaud/skyux/compare/9.30.2...9.30.3) (2024-03-20)


### Bug Fixes

* **components/forms:** radio group uses a fieldset for accessibility grouping ([#2142](https://github.com/blackbaud/skyux/issues/2142)) ([09ec652](https://github.com/blackbaud/skyux/commit/09ec6524d22dba76b63f944f8da1e4bc1c44ad8c))
* **components/tabs:** suppress indistinct values from sectioned form `indexChange` event ([#2147](https://github.com/blackbaud/skyux/issues/2147)) ([a2db930](https://github.com/blackbaud/skyux/commit/a2db93092298675eae09e947ab73a3e15d1d06ea))

## [10.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.5...10.0.0-alpha.6) (2024-03-20)


### Features

* **components/ag-grid:** update header styles in modern to match `h4` ([#2133](https://github.com/blackbaud/skyux/issues/2133)) ([3b98638](https://github.com/blackbaud/skyux/commit/3b986382eaf93fb5682e31ae8e405e0ef607764b))
* **components/text-editor:** add `labelText` input to text editor component ([#2139](https://github.com/blackbaud/skyux/issues/2139)) ([638f537](https://github.com/blackbaud/skyux/commit/638f5375ec7e942a9853de607a32020ab5300c9d))


### Bug Fixes

* **components/ag-grid:** make row selector keyboard accessible ([#2134](https://github.com/blackbaud/skyux/issues/2134)) ([0881ce9](https://github.com/blackbaud/skyux/commit/0881ce9aca465c1a4b73be7d14531deabc155b4a))

## [10.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.4...10.0.0-alpha.5) (2024-03-15)


### Features

* **components/ag-grid:** add hover style for header resize ([#2119](https://github.com/blackbaud/skyux/issues/2119)) ([03afd40](https://github.com/blackbaud/skyux/commit/03afd4007a987588c0eb547a431dff1af0381a0a))


### Bug Fixes

* **components/datetime:** accept manual input for month name date formats ([#2124](https://github.com/blackbaud/skyux/issues/2124)) ([#2126](https://github.com/blackbaud/skyux/issues/2126)) ([d270d04](https://github.com/blackbaud/skyux/commit/d270d045bce847e08cb30adf11a98695d3b51112))
* **components/router:** unlinked skyHref instances do not style as links when in an alert ([#2125](https://github.com/blackbaud/skyux/issues/2125)) ([#2127](https://github.com/blackbaud/skyux/issues/2127)) ([bf04b2a](https://github.com/blackbaud/skyux/commit/bf04b2acfa8f4d6d33bd60d3e93295934a968bbb))
* **components/tabs:** activate vertical tab only when active=true ([#2121](https://github.com/blackbaud/skyux/issues/2121)) ([#2122](https://github.com/blackbaud/skyux/issues/2122)) ([0057194](https://github.com/blackbaud/skyux/commit/00571946db1cdd4a090212f2ec605441a03ec770))
* **components/theme:** address clipboard icon metadata issue ([#2129](https://github.com/blackbaud/skyux/issues/2129)) ([#2132](https://github.com/blackbaud/skyux/issues/2132)) ([ee69193](https://github.com/blackbaud/skyux/commit/ee69193dc8b2d70e0e5a6cee8971f0eaffb629da))

## [9.30.2](https://github.com/blackbaud/skyux/compare/9.30.1...9.30.2) (2024-03-14)


### Bug Fixes

* **components/theme:** address clipboard icon metadata issue ([#2129](https://github.com/blackbaud/skyux/issues/2129)) ([f2c9041](https://github.com/blackbaud/skyux/commit/f2c90410809b8c699cf381dae947cacf5972a3a1))

## [9.30.1](https://github.com/blackbaud/skyux/compare/9.30.0...9.30.1) (2024-03-13)


### Bug Fixes

* **components/datetime:** accept manual input for month name date formats ([#2124](https://github.com/blackbaud/skyux/issues/2124)) ([a000c12](https://github.com/blackbaud/skyux/commit/a000c1205bc066b37046273e4f4fc877692166f4))
* **components/router:** unlinked skyHref instances do not style as links when in an alert ([#2125](https://github.com/blackbaud/skyux/issues/2125)) ([e36a478](https://github.com/blackbaud/skyux/commit/e36a478f7baf08c8fa0715b56056585e21fbac32))
* **components/tabs:** activate vertical tab only when active=true ([#2121](https://github.com/blackbaud/skyux/issues/2121)) ([c6e798c](https://github.com/blackbaud/skyux/commit/c6e798c2ad5fea90320c37da2859e5b2d3b94c24))

## [10.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.3...10.0.0-alpha.4) (2024-03-13)


### ⚠ BREAKING CHANGES

* **components/forms:** Calls to `SkyInputBoxHarness.queryHarness`, `SkyRepeaterItemHarness.queryHarness`, `SkyLookupHarness.queryHarness`, and `SkyPopoverContentHarness.queryHarness` will now throw an error if a child harness cannot be found. An `update` schematic will replace existing `queryHarness` calls with `queryHarnessOrNull` to avoid breaking existing tests. Thanks @isaacaggrey!

### Features

* **components/ag-grid:** move and resize column header via keyboard ([#2107](https://github.com/blackbaud/skyux/issues/2107)) ([e2af7c2](https://github.com/blackbaud/skyux/commit/e2af7c2cd26318672df05983c4490b6c13d61438))
* **components/ag-grid:** schematic for AG Grid 31 changes ([#2100](https://github.com/blackbaud/skyux/issues/2100)) ([aaad68e](https://github.com/blackbaud/skyux/commit/aaad68ef8235382ffe3a48fb8bcc66b72dd51aec))
* **components/forms:** `SkyComponentHarness.queryHarness` throws if child harness not found ([#2103](https://github.com/blackbaud/skyux/issues/2103)) ([c9fceb2](https://github.com/blackbaud/skyux/commit/c9fceb24f8c36475e0fb1cfbf03787f38da01147))
* **components/forms:** add form errors to single file attachment ([#2094](https://github.com/blackbaud/skyux/issues/2094)) ([#2106](https://github.com/blackbaud/skyux/issues/2106)) ([d54020e](https://github.com/blackbaud/skyux/commit/d54020e079f0981b76bbc6a8d4187e5a8843e03c))
* **components/forms:** move file attachment url placeholder text to hint text ([#2113](https://github.com/blackbaud/skyux/issues/2113)) ([ba36660](https://github.com/blackbaud/skyux/commit/ba366606bb6a6d71386944e4a4b66525a9954608))
* **components/modals:** add `close` method to `SkyConfirmInstance` ([#2112](https://github.com/blackbaud/skyux/issues/2112)) ([4b792e3](https://github.com/blackbaud/skyux/commit/4b792e370fc1b8a24c22b33137cf70b676312dff))
* **components/modals:** add `SkyConfirmTestingController` to mock confirm dialogs in tests ([#2114](https://github.com/blackbaud/skyux/issues/2114)) ([2a0d514](https://github.com/blackbaud/skyux/commit/2a0d514d027cadd3c2ce8dd046325241dee806fe))


### Bug Fixes

* **components/forms:** add booleanAttribute transform to labelHidden inputs ([#2115](https://github.com/blackbaud/skyux/issues/2115)) ([#2116](https://github.com/blackbaud/skyux/issues/2116)) ([14eb473](https://github.com/blackbaud/skyux/commit/14eb473d1df328cb8f5766a405c6f8cf13487a94))
* **components/tabs:** add stacked to wizard code example input boxes ([#2117](https://github.com/blackbaud/skyux/issues/2117)) ([#2118](https://github.com/blackbaud/skyux/issues/2118)) ([8071ebc](https://github.com/blackbaud/skyux/commit/8071ebcfc81bbd45178d29d56ef304a35d46e669))
* **components/tabs:** don't apply negative margins to vertical tabsets and sectioned forms that do not use full modal ([#2110](https://github.com/blackbaud/skyux/issues/2110)) ([cff428e](https://github.com/blackbaud/skyux/commit/cff428ef20ee94110aacced27458723673b35562))

## [9.30.0](https://github.com/blackbaud/skyux/compare/9.29.0...9.30.0) (2024-03-12)


### Features

* **components/forms:** add form errors to single file attachment ([#2094](https://github.com/blackbaud/skyux/issues/2094)) ([0b84ed4](https://github.com/blackbaud/skyux/commit/0b84ed48b30574a8bd7a43f407e9ed6e75442adf))


### Bug Fixes

* **components/forms:** add booleanAttribute transform to labelHidden inputs ([#2115](https://github.com/blackbaud/skyux/issues/2115)) ([26ed02c](https://github.com/blackbaud/skyux/commit/26ed02c80bee5fc2d68d0336e9f1184f073aef4a))
* **components/tabs:** add stacked to wizard code example input boxes ([#2117](https://github.com/blackbaud/skyux/issues/2117)) ([fe237f5](https://github.com/blackbaud/skyux/commit/fe237f5bd5bb4f52d48c3bfd34de244c00262d26))
* **components/tabs:** set appropriate `:focus-visible` styles for selected tab buttons ([#2092](https://github.com/blackbaud/skyux/issues/2092)) ([93fb385](https://github.com/blackbaud/skyux/commit/93fb38530498fa8aad2722c59e86e134ef98bb84))

## [10.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.2...10.0.0-alpha.3) (2024-03-05)


### ⚠ BREAKING CHANGES

* **components/datetime:** date range service provided in root ([#2096](https://github.com/blackbaud/skyux/issues/2096))
* **components/tabs:** The `sky-tab` component's `tabIndex` input clashes with the native HTML `tabindex` attribute, so `tabIndex` has been renamed to `tabIndexValue`.
* **components/ag-grid:** Add support for AG Grid 31.1.1 and remove support for AG Grid below 31.1.1.
* **components/ag-grid:** Data Grids will now allow text selection by default when range selection is not enabled.
* **sdk/prettier-schematics:** Prettier 3 requires manually setting plugins in its configuration. This change will automatically add known plugins to `.prettierrc.json`, but there is a chance a plugin will be missed after the update.
* **components/datetime:** The placeholder text for the expected datepicker date format has moved to the hint text of wrapping input box components. This hint text will appear before any hint text specified on the wrapping input box. Consumers should ensure that all datepicker components are wrapped in an input box component and that the input box's labelText input is specified to ensure proper accessibility labels.

### Features

* **components/ag-grid:** add support for AG Grid 31 ([#2054](https://github.com/blackbaud/skyux/issues/2054)) ([8132edd](https://github.com/blackbaud/skyux/commit/8132eddce710596c61105e6087a3d08b4a539256))
* **components/ag-grid:** datepicker cell editor date format information moved to input tooltip ([#2091](https://github.com/blackbaud/skyux/issues/2091)) ([d58be5f](https://github.com/blackbaud/skyux/commit/d58be5fa26e792095969878289d784ef43ed29c6))
* **components/ag-grid:** enable text selection for data grids ([#2035](https://github.com/blackbaud/skyux/issues/2035)) ([7a3ad29](https://github.com/blackbaud/skyux/commit/7a3ad29f5004acdb87d92ca54f682f46139e17f1))
* **components/ag-grid:** update default theme background for uneditable cells ([#2047](https://github.com/blackbaud/skyux/issues/2047)) ([760bce7](https://github.com/blackbaud/skyux/commit/760bce7099f106a5b7ce872342b53ff7db195e81))
* **components/colorpicker:** add focus trap to colorpicker ([#2060](https://github.com/blackbaud/skyux/issues/2060)) ([#2075](https://github.com/blackbaud/skyux/issues/2075)) ([acdb434](https://github.com/blackbaud/skyux/commit/acdb434d44e684103240d36079ffb3f91a682b1f))
* **components/datetime:** date range service provided in root ([#2096](https://github.com/blackbaud/skyux/issues/2096)) ([486c502](https://github.com/blackbaud/skyux/commit/486c5028165b64004ac11334cb1f8ffc4c1b6848))
* **components/datetime:** datepicker date format information moved to input box hint text ([#2028](https://github.com/blackbaud/skyux/issues/2028)) ([ac64105](https://github.com/blackbaud/skyux/commit/ac641050ef392cb686fd053dc200b5afb107937a))
* **components/datetime:** improve screen reader labels for values on datepicker calendar ([#2051](https://github.com/blackbaud/skyux/issues/2051)) ([#2076](https://github.com/blackbaud/skyux/issues/2076)) ([bb7f956](https://github.com/blackbaud/skyux/commit/bb7f95631ff8b6b8b7de984286cbc7b46594ad45))
* **components/forms:** add labelText input to toggle switch ([#2019](https://github.com/blackbaud/skyux/issues/2019)) ([#2052](https://github.com/blackbaud/skyux/issues/2052)) ([15c8de1](https://github.com/blackbaud/skyux/commit/15c8de195c06868976d9c8c7469e6d1c9dfd0f9e))
* **components/forms:** add labelText to single file attachment ([#2059](https://github.com/blackbaud/skyux/issues/2059)) ([#2072](https://github.com/blackbaud/skyux/issues/2072)) ([bc64d2c](https://github.com/blackbaud/skyux/commit/bc64d2cf32c5046e74d85e2eaa715bf00acb6e50))
* **components/forms:** checkbox label deprecations ([#2055](https://github.com/blackbaud/skyux/issues/2055)) ([#2062](https://github.com/blackbaud/skyux/issues/2062)) ([96bdd40](https://github.com/blackbaud/skyux/commit/96bdd407fdfb0b2e61fffa07cdd43f22da095e1d))
* **components/http:** provide svcid to auth-client ([#2038](https://github.com/blackbaud/skyux/issues/2038)) ([#2074](https://github.com/blackbaud/skyux/issues/2074)) ([5c2c595](https://github.com/blackbaud/skyux/commit/5c2c595e1ece308f8c2c7ade8b595ea95cdc9356))
* **components/lists:** repeater back to top button uses new `arrow-up` icon ([#2089](https://github.com/blackbaud/skyux/issues/2089)) ([8affcb7](https://github.com/blackbaud/skyux/commit/8affcb766775807d52271810caf7429706a412d3))
* **components/modals:** add modal form errors code example ([#2065](https://github.com/blackbaud/skyux/issues/2065)) ([#2066](https://github.com/blackbaud/skyux/issues/2066)) ([ee3157f](https://github.com/blackbaud/skyux/commit/ee3157f29560e9678eff7041a7798f0453718c28))
* **components/phone-field:** phone format information moved to input box hint text ([#2061](https://github.com/blackbaud/skyux/issues/2061)) ([a9cf856](https://github.com/blackbaud/skyux/commit/a9cf856630865fd2c7ffa01a23eb4bee8cff0655))
* **components/theme:** update h4 and h5 styles in modern theme ([#2095](https://github.com/blackbaud/skyux/issues/2095)) ([eec1de3](https://github.com/blackbaud/skyux/commit/eec1de36c720f4d55ea7899080e5c6fe37a2574f))
* **components/tiles:** set tile content aria label to tile title id ([#2081](https://github.com/blackbaud/skyux/issues/2081)) ([#2084](https://github.com/blackbaud/skyux/issues/2084)) ([b9890d0](https://github.com/blackbaud/skyux/commit/b9890d0df5d3f752d1de87a2befe186bca6ce1b6))
* **sdk/prettier-schematics:** add support for `prettier@3` ([#2053](https://github.com/blackbaud/skyux/issues/2053)) ([0131e05](https://github.com/blackbaud/skyux/commit/0131e05b5bfe434e737079ba6ccde26a7ae84292))
* update `intl-tel-input` and `google-libphonenumber` dependencies ([#2097](https://github.com/blackbaud/skyux/issues/2097)) ([accc87d](https://github.com/blackbaud/skyux/commit/accc87d97a95b29ca976cdb39a47f6ba2cdf5799))


### Bug Fixes

* **components/ag-grid:** a11y test intermittently failing ([#2086](https://github.com/blackbaud/skyux/issues/2086)) ([203881f](https://github.com/blackbaud/skyux/commit/203881f1b8e268e1708aaab743ad5c2b1ef72dd9))
* **components/ag-grid:** additional AG Grid schematic changes ([#2070](https://github.com/blackbaud/skyux/issues/2070)) ([2006190](https://github.com/blackbaud/skyux/commit/2006190a458010265cb90befb01dc32143d4dd2d))
* **components/ag-grid:** check `isDestroyed` before grid api call ([#2080](https://github.com/blackbaud/skyux/issues/2080)) ([162c3c6](https://github.com/blackbaud/skyux/commit/162c3c61663ec3fcb3c31e9d800758ed4cd6297f))
* **components/forms:** style `sky-radio` as an inline-block element ([#2082](https://github.com/blackbaud/skyux/issues/2082)) ([#2093](https://github.com/blackbaud/skyux/issues/2093)) ([05c356a](https://github.com/blackbaud/skyux/commit/05c356a58f43be1fdcffcc9ae08f9e4fa908253d))
* **components/indicators:** address icon metadata issues ([#2069](https://github.com/blackbaud/skyux/issues/2069)) ([#2073](https://github.com/blackbaud/skyux/issues/2073)) ([0f2e541](https://github.com/blackbaud/skyux/commit/0f2e541022ab65ecde55b8da4cc2a69034a23adc))
* **components/packages:** skip deleting compat stylesheets if they don't exist ([#2077](https://github.com/blackbaud/skyux/issues/2077)) ([664fa57](https://github.com/blackbaud/skyux/commit/664fa57d366c7c15719ce7b15d246cd88d3c130d))
* **components/tabs:** rename tabIndex to tabIndexValue ([#2090](https://github.com/blackbaud/skyux/issues/2090)) ([ff1a2be](https://github.com/blackbaud/skyux/commit/ff1a2befd3daa778138aa8deeb5710a9d4d93d72))
* mark new `labelText` inputs as preview features ([#2087](https://github.com/blackbaud/skyux/issues/2087)) ([#2088](https://github.com/blackbaud/skyux/issues/2088)) ([0439e29](https://github.com/blackbaud/skyux/commit/0439e29f6e446befa6efc8cd272d28cfe75e49b7))

## [9.29.0](https://github.com/blackbaud/skyux/compare/9.28.0...9.29.0) (2024-03-04)


### Features

* **components/tiles:** set tile content aria label to tile title id ([#2081](https://github.com/blackbaud/skyux/issues/2081)) ([0166919](https://github.com/blackbaud/skyux/commit/01669199e472b78a3e9ed1e34bfc62c1feb370e9))


### Bug Fixes

* **components/forms:** style `sky-radio` as an inline-block element ([#2082](https://github.com/blackbaud/skyux/issues/2082)) ([681996d](https://github.com/blackbaud/skyux/commit/681996d125165c1bd67faaa2d0a984f8c7151b2a))
* mark new `labelText` inputs as preview features ([#2087](https://github.com/blackbaud/skyux/issues/2087)) ([292a83c](https://github.com/blackbaud/skyux/commit/292a83ce963b10cf357ed3d7c819cf20d9f594ea))

## [9.28.0](https://github.com/blackbaud/skyux/compare/9.27.0...9.28.0) (2024-02-29)


### Features

* **components/colorpicker:** add focus trap to colorpicker ([#2060](https://github.com/blackbaud/skyux/issues/2060)) ([76a76fd](https://github.com/blackbaud/skyux/commit/76a76fd60b3cff2254adb39f3761910a95302fc4))
* **components/datetime:** improve screen reader labels for values on datepicker calendar ([#2051](https://github.com/blackbaud/skyux/issues/2051)) ([58ca714](https://github.com/blackbaud/skyux/commit/58ca714aa4304402705ec4a0523c2923896be778))
* **components/forms:** add labelText to single file attachment ([#2059](https://github.com/blackbaud/skyux/issues/2059)) ([75e5b47](https://github.com/blackbaud/skyux/commit/75e5b4791574221f4318bb43d869365e29edc6f6))
* **components/http:** provide svcid to auth-client ([#2038](https://github.com/blackbaud/skyux/issues/2038)) ([9268fe8](https://github.com/blackbaud/skyux/commit/9268fe8af7916cdae619cc112ecc715559fcc366))


### Bug Fixes

* **components/indicators:** address icon metadata issues ([#2069](https://github.com/blackbaud/skyux/issues/2069)) ([ae48904](https://github.com/blackbaud/skyux/commit/ae48904a8273fbe72d8b34d203b6b235804b58d5))

## [9.27.0](https://github.com/blackbaud/skyux/compare/9.26.0...9.27.0) (2024-02-29)


### Features

* **components/forms:** add labelText input to toggle switch ([#2019](https://github.com/blackbaud/skyux/issues/2019)) ([107c6ee](https://github.com/blackbaud/skyux/commit/107c6eea69472a56fde22d94f4337da327b9490c))
* **components/forms:** checkbox label deprecations ([#2055](https://github.com/blackbaud/skyux/issues/2055)) ([6f74e71](https://github.com/blackbaud/skyux/commit/6f74e71df7b985a69340b9b037660edf72d721e7))
* **components/forms:** radio button form errors support ([#2044](https://github.com/blackbaud/skyux/issues/2044)) ([59dca59](https://github.com/blackbaud/skyux/commit/59dca5979056863d4db76397d41ba345e6a85705))
* **components/modals:** add modal form errors code example ([#2065](https://github.com/blackbaud/skyux/issues/2065)) ([3cdd48b](https://github.com/blackbaud/skyux/commit/3cdd48b8b1192b0dddcbc199b3e42bed62fc5d7a))

## [10.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.1...10.0.0-alpha.2) (2024-02-23)


### ⚠ BREAKING CHANGES

* **components/modals:** The `SkyConfirmInstance`'s `closed` property has been changed to an `Observable<SkyConfirmCloseEventArgs>`. This change drives consistency throughout the SKY UX libraries and allows consumers to chain observables together when appropriate. Consumers who are constructing `SkyConfirmInstance` objects or call the `closed` property's `emit` function will need to update their code to no longer trigger the `closed` event directly.

### Features

* **components/ag-grid:** add support for AG Grid 30 ([#1993](https://github.com/blackbaud/skyux/issues/1993)) ([fcf47af](https://github.com/blackbaud/skyux/commit/fcf47af483e6c8d09e4454efa2fa3083b7ebb42f))
* **components/ag-grid:** support custom label for row selector ([#2029](https://github.com/blackbaud/skyux/issues/2029)) ([#2032](https://github.com/blackbaud/skyux/issues/2032)) ([e6c2226](https://github.com/blackbaud/skyux/commit/e6c22263f98d6c71021455c4130a6b35b48b02ea))
* **components/colorpicker:** add form errors to colorpicker ([#1999](https://github.com/blackbaud/skyux/issues/1999)) ([#2004](https://github.com/blackbaud/skyux/issues/2004)) ([9b56708](https://github.com/blackbaud/skyux/commit/9b567082222a069594b02564196536e0d8e3a544))
* **components/datetime:** add aria labels to datepicker calendar navigation buttons ([#2033](https://github.com/blackbaud/skyux/issues/2033)) ([#2042](https://github.com/blackbaud/skyux/issues/2042)) ([21d1edb](https://github.com/blackbaud/skyux/commit/21d1edbc7317bb149877c79ab17db21dde5c37e6))
* **components/datetime:** improve keyboard navigation on datepicker calendar ([#1964](https://github.com/blackbaud/skyux/issues/1964)) ([#2026](https://github.com/blackbaud/skyux/issues/2026)) ([44dde5e](https://github.com/blackbaud/skyux/commit/44dde5e19a618a616026e2976074435dd7547a00))
* **components/forms:** add form errors to checkbox ([#1994](https://github.com/blackbaud/skyux/issues/1994)) ([#2003](https://github.com/blackbaud/skyux/issues/2003)) ([3e77234](https://github.com/blackbaud/skyux/commit/3e7723494343da3026c3a8f5e469b8bac3c58661))
* **components/forms:** add labelText to radio group ([#2018](https://github.com/blackbaud/skyux/issues/2018)) ([#2037](https://github.com/blackbaud/skyux/issues/2037)) ([d1a415a](https://github.com/blackbaud/skyux/commit/d1a415ac3455bd6dc6d8078636eed2112666621a))
* **components/forms:** hide required asterisk from screen readers ([#1982](https://github.com/blackbaud/skyux/issues/1982)) ([#1995](https://github.com/blackbaud/skyux/issues/1995)) ([62b2995](https://github.com/blackbaud/skyux/commit/62b29959fb8c5dbe909a464153f895da45a64f00))
* **components/forms:** radio button form errors support ([#2044](https://github.com/blackbaud/skyux/issues/2044)) ([#2046](https://github.com/blackbaud/skyux/issues/2046)) ([865ad00](https://github.com/blackbaud/skyux/commit/865ad00424edc32e07fa8c214c76b17e7ae216e0))
* **components/indicators:** add up arrow icon ([#2021](https://github.com/blackbaud/skyux/issues/2021)) ([#2022](https://github.com/blackbaud/skyux/issues/2022)) ([189d2aa](https://github.com/blackbaud/skyux/commit/189d2aa7b8aa526b49b83763df55ba04c780fd49))
* **components/lists:** improve keyboard navigation on sort picker ([#2005](https://github.com/blackbaud/skyux/issues/2005)) ([#2040](https://github.com/blackbaud/skyux/issues/2040)) ([2c13741](https://github.com/blackbaud/skyux/commit/2c13741e135c3aba317cce39738f22e4082c8e30))
* **components/modals:** confirm instance uses an observable for the closed notification ([#2031](https://github.com/blackbaud/skyux/issues/2031)) ([3b8f975](https://github.com/blackbaud/skyux/commit/3b8f9757b8750cb65f5d3c507f11d3a6b5bb1d7d))
* **components/packages:** remove backward compatible stylesheets from prior migrations ([#2041](https://github.com/blackbaud/skyux/issues/2041)) ([a55abe7](https://github.com/blackbaud/skyux/commit/a55abe7bd68b3ecde404c85f534b97390b4083b2))
* **components/packages:** update axe-core if @skyux-sdk/testing installed ([#2030](https://github.com/blackbaud/skyux/issues/2030)) ([6ed4b7d](https://github.com/blackbaud/skyux/commit/6ed4b7d61c6d98ae5c38f80211660a3b8103320d))
* **components/tabs:** add keyboard navigation to vertical tabset ([#1978](https://github.com/blackbaud/skyux/issues/1978)) ([#1986](https://github.com/blackbaud/skyux/issues/1986)) ([55eca8b](https://github.com/blackbaud/skyux/commit/55eca8b038e24730b8a821956c9d76fcb1215472))


### Bug Fixes

* **components/datetime:** keep date consistent when switching meridies ([#2034](https://github.com/blackbaud/skyux/issues/2034)) ([#2039](https://github.com/blackbaud/skyux/issues/2039)) ([c3f5c12](https://github.com/blackbaud/skyux/commit/c3f5c122973abebc5e83a6739805b2d3cabc5b76))
* **components/forms:** character counter reads to screen readers at unobtrusive intervals ([#1947](https://github.com/blackbaud/skyux/issues/1947)) ([#2001](https://github.com/blackbaud/skyux/issues/2001)) ([1651c16](https://github.com/blackbaud/skyux/commit/1651c16c66f762ae738f43cd7acbbf95dad1a059))
* **components/forms:** document form error inputs as required ([#2011](https://github.com/blackbaud/skyux/issues/2011)) ([#2012](https://github.com/blackbaud/skyux/issues/2012)) ([e421859](https://github.com/blackbaud/skyux/commit/e4218591e0723529ad91a35d51930083a4ec8570))
* **components/forms:** improve form error documentation ([#2007](https://github.com/blackbaud/skyux/issues/2007)) ([#2008](https://github.com/blackbaud/skyux/issues/2008)) ([1ec6a39](https://github.com/blackbaud/skyux/commit/1ec6a39a0a4ec44c3d4757116ac37c50fba811f0))
* **components/forms:** refactor form errors ([#1981](https://github.com/blackbaud/skyux/issues/1981)) ([#1988](https://github.com/blackbaud/skyux/issues/1988)) ([915a64a](https://github.com/blackbaud/skyux/commit/915a64a3ca5cf38c285258587eb61f9ab8ddb30a))
* **components/popovers:** disabled dropdown items are styled to not appear clickable ([#2020](https://github.com/blackbaud/skyux/issues/2020)) ([bc00749](https://github.com/blackbaud/skyux/commit/bc00749b8fdb1d67fb3b7580d6491c7cfc5a05af))
* **components/popovers:** popovers with a hover trigger display when the trigger element is focused ([#1991](https://github.com/blackbaud/skyux/issues/1991)) ([#1997](https://github.com/blackbaud/skyux/issues/1997)) ([d34aabb](https://github.com/blackbaud/skyux/commit/d34aabba2f87f9f963556795e95140cc23f06532))
* **components/tabs:** show vertical tab content when activated programmatically after init ([#2024](https://github.com/blackbaud/skyux/issues/2024)) ([#2027](https://github.com/blackbaud/skyux/issues/2027)) ([35f1ee2](https://github.com/blackbaud/skyux/commit/35f1ee2672a23396c6804a0249e6e1ea0374a41c))
* **components/tabs:** tabs are read by screen readers in an industry standard format ([#1984](https://github.com/blackbaud/skyux/issues/1984)) ([#2000](https://github.com/blackbaud/skyux/issues/2000)) ([54f070d](https://github.com/blackbaud/skyux/commit/54f070dce75fb021252e0bced43b3458c019d5e3))
* **components/tiles:** tile summary is not visible to screen readers when tile is expanded ([#2002](https://github.com/blackbaud/skyux/issues/2002)) ([#2016](https://github.com/blackbaud/skyux/issues/2016)) ([9cfdcb6](https://github.com/blackbaud/skyux/commit/9cfdcb62babbdf95db63c7538c1d44c2b4b5898c))

## [9.26.0](https://github.com/blackbaud/skyux/compare/9.25.0...9.26.0) (2024-02-22)


### Features

* **components/ag-grid:** support custom label for row selector ([#2029](https://github.com/blackbaud/skyux/issues/2029)) ([d94feab](https://github.com/blackbaud/skyux/commit/d94feab0751dd0fa9b435f4036bd123822d7385b))
* **components/datetime:** add aria labels to datepicker calendar navigation buttons ([#2033](https://github.com/blackbaud/skyux/issues/2033)) ([655eb6f](https://github.com/blackbaud/skyux/commit/655eb6fa7d39f4731f9c9524f5aa918ebb3acbaa))
* **components/datetime:** improve keyboard navigation on datepicker calendar ([#1964](https://github.com/blackbaud/skyux/issues/1964)) ([b745087](https://github.com/blackbaud/skyux/commit/b7450877f5e4e39440b3fad0065bbb22524a0b08))
* **components/forms:** add labelText to radio group ([#2018](https://github.com/blackbaud/skyux/issues/2018)) ([80a2507](https://github.com/blackbaud/skyux/commit/80a25072e9e5304b47d8a8faaa14b2d8f17b2e5d))
* **components/lists:** improve keyboard navigation on sort picker ([#2005](https://github.com/blackbaud/skyux/issues/2005)) ([9304d02](https://github.com/blackbaud/skyux/commit/9304d02ebb075f371a7b36e70155cc432bce8b17))


### Bug Fixes

* **components/datetime:** keep date consistent when switching meridies ([#2034](https://github.com/blackbaud/skyux/issues/2034)) ([a822317](https://github.com/blackbaud/skyux/commit/a822317049cb81fa66304837f5dd1967bb9c0a9c))
* **components/tabs:** show vertical tab content when activated programmatically after init ([#2024](https://github.com/blackbaud/skyux/issues/2024)) ([d453e40](https://github.com/blackbaud/skyux/commit/d453e4075c013b578b1ed7e6a1859ec390de3f90))

## [9.25.0](https://github.com/blackbaud/skyux/compare/9.24.2...9.25.0) (2024-02-14)


### Features

* **components/indicators:** add up arrow icon ([#2021](https://github.com/blackbaud/skyux/issues/2021)) ([4534d43](https://github.com/blackbaud/skyux/commit/4534d433e903fcd5348504850c82d18bde460507))


### Bug Fixes

* **components/tiles:** tile summary is not visible to screen readers when tile is expanded ([#2002](https://github.com/blackbaud/skyux/issues/2002)) ([80ab964](https://github.com/blackbaud/skyux/commit/80ab9641e8056bdf831cc0cd81cfdb15764544bb))

## [9.24.2](https://github.com/blackbaud/skyux/compare/9.24.1...9.24.2) (2024-02-13)


### Bug Fixes

* **components/forms:** document form error inputs as required ([#2011](https://github.com/blackbaud/skyux/issues/2011)) ([2858037](https://github.com/blackbaud/skyux/commit/2858037e70bab844ed80cb36b36c7ab486d2e601))

## [9.24.1](https://github.com/blackbaud/skyux/compare/9.24.0...9.24.1) (2024-02-13)


### Bug Fixes

* **components/forms:** improve form error documentation ([#2007](https://github.com/blackbaud/skyux/issues/2007)) ([845bb44](https://github.com/blackbaud/skyux/commit/845bb44e087bdfe2f8cd58ed4aa2a579c6c33e1f))

## [9.24.0](https://github.com/blackbaud/skyux/compare/9.23.0...9.24.0) (2024-02-08)


### Features

* **components/colorpicker:** add form errors to colorpicker ([#1999](https://github.com/blackbaud/skyux/issues/1999)) ([e16f096](https://github.com/blackbaud/skyux/commit/e16f0961ef7db41231dc1b0d674bd1f990ceb47f))
* **components/forms:** add form errors to checkbox ([#1994](https://github.com/blackbaud/skyux/issues/1994)) ([71e931e](https://github.com/blackbaud/skyux/commit/71e931e25517d38e7fe55587c687fed614f0f138))
* **components/forms:** hide required asterisk from screen readers ([#1982](https://github.com/blackbaud/skyux/issues/1982)) ([b30bb09](https://github.com/blackbaud/skyux/commit/b30bb09ee25365fbe3253e3c978b2ab3ba644bcd))


### Bug Fixes

* **components/forms:** character counter reads to screen readers at unobtrusive intervals ([#1947](https://github.com/blackbaud/skyux/issues/1947)) ([eb5c65c](https://github.com/blackbaud/skyux/commit/eb5c65cd42a2adc4f27f98610377657b8f23e9de))
* **components/popovers:** popovers with a hover trigger display when the trigger element is focused ([#1991](https://github.com/blackbaud/skyux/issues/1991)) ([8258a43](https://github.com/blackbaud/skyux/commit/8258a43a707fdaddb9d2c01b357e668374992b61))
* **components/tabs:** tabs are read by screen readers in an industry standard format ([#1984](https://github.com/blackbaud/skyux/issues/1984)) ([f4fba7c](https://github.com/blackbaud/skyux/commit/f4fba7c76531d183ed7f85a2b2fc293544570b32))

## [9.23.0](https://github.com/blackbaud/skyux/compare/9.22.0...9.23.0) (2024-02-05)


### Features

* **components/colorpicker:** add labelText input ([#1968](https://github.com/blackbaud/skyux/issues/1968)) ([f19cb29](https://github.com/blackbaud/skyux/commit/f19cb29d0735177c6939e7a854bd4097d5a71d4b))
* **components/tabs:** add keyboard navigation to vertical tabset ([#1978](https://github.com/blackbaud/skyux/issues/1978)) ([f0ce7d4](https://github.com/blackbaud/skyux/commit/f0ce7d4a4fe1f008239da6ddb0257b0bda67b47d))


### Bug Fixes

* **components/forms:** refactor form errors ([#1981](https://github.com/blackbaud/skyux/issues/1981)) ([f9f0391](https://github.com/blackbaud/skyux/commit/f9f0391411f7c2b70e8a18050b3e8533f0381d3b))

## [10.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/10.0.0-alpha.0...10.0.0-alpha.1) (2024-02-02)


### Features

* **components/autonumeric:** update `autonumeric` to `4.10.4` ([#1974](https://github.com/blackbaud/skyux/issues/1974)) ([06afbcf](https://github.com/blackbaud/skyux/commit/06afbcf120732db11688799ccb930d397b77d8f3))
* **components/colorpicker:** add labelText input ([#1968](https://github.com/blackbaud/skyux/issues/1968)) ([#1979](https://github.com/blackbaud/skyux/issues/1979)) ([f27b176](https://github.com/blackbaud/skyux/commit/f27b176969b6960e681d28dfffe97f1d9ab9178f))
* **components/datetime:** update `moment` to `2.30.1` ([#1975](https://github.com/blackbaud/skyux/issues/1975)) ([5fe13c8](https://github.com/blackbaud/skyux/commit/5fe13c881f2e6e64f9e823d52ebed604d57222ed))
* **components/forms:** add checkbox labelText input ([#1965](https://github.com/blackbaud/skyux/issues/1965)) ([#1966](https://github.com/blackbaud/skyux/issues/1966)) ([44b6f31](https://github.com/blackbaud/skyux/commit/44b6f3152e4681aba1a67cd8b6114a152888234b))
* **components/text-editor:** update `dompurify` to `3.0.8` ([#1973](https://github.com/blackbaud/skyux/issues/1973)) ([81ff0bc](https://github.com/blackbaud/skyux/commit/81ff0bc67ee55a56b034bb3b4f41422ed2d91152))


### Bug Fixes

* **components/packages:** standardize how schematics visit project files ([#1967](https://github.com/blackbaud/skyux/issues/1967)) ([#1970](https://github.com/blackbaud/skyux/issues/1970)) ([24d9190](https://github.com/blackbaud/skyux/commit/24d91903f34c5b83f107fbc454d071880be0849d))
* **sdk/eslint-config:** downgrade `package-json` to `7.0.0` since it only works with ES modules ([#1985](https://github.com/blackbaud/skyux/issues/1985)) ([8b25942](https://github.com/blackbaud/skyux/commit/8b25942d1774d1f089ee5774f748c464facddb0d))

## [9.22.0](https://github.com/blackbaud/skyux/compare/9.21.3...9.22.0) (2024-01-29)


### Features

* **components/forms:** add checkbox labelText input ([#1965](https://github.com/blackbaud/skyux/issues/1965)) ([f34bfb5](https://github.com/blackbaud/skyux/commit/f34bfb5d935aad924bd828e351c407663904d5f6))


### Bug Fixes

* **components/packages:** standardize how schematics visit project files ([#1967](https://github.com/blackbaud/skyux/issues/1967)) ([2a226f0](https://github.com/blackbaud/skyux/commit/2a226f0db85448884db5a984d7824174857ecbe4))
* **components/toast:** toast close buttons have distinct aria labels ([#1951](https://github.com/blackbaud/skyux/issues/1951)) ([687a1f5](https://github.com/blackbaud/skyux/commit/687a1f58b72d6ad09ef017c6997f3a31a835e9ce))

## [10.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/9.21.3...10.0.0-alpha.0) (2024-01-24)


### ⚠ BREAKING CHANGES

* Added support for Angular 17 and removed support for Angular 16

### Features

* add Angular 17 support ([#1949](https://github.com/blackbaud/skyux/issues/1949)) ([6c6af7b](https://github.com/blackbaud/skyux/commit/6c6af7bbd72266cc8a7ded47301b66fa3faeffd8))


### Bug Fixes

* **components/toast:** toast close buttons have distinct aria labels ([#1951](https://github.com/blackbaud/skyux/issues/1951)) ([#1957](https://github.com/blackbaud/skyux/issues/1957)) ([de5ced7](https://github.com/blackbaud/skyux/commit/de5ced79a4d86314631beacdb44558a874172191))

## [9.21.3](https://github.com/blackbaud/skyux/compare/9.21.2...9.21.3) (2024-01-23)


### Bug Fixes

* **components/datetime:** datepicker calendar overlay prevents unintended keyboard navigation from reaching parent components ([#1952](https://github.com/blackbaud/skyux/issues/1952)) ([34c8941](https://github.com/blackbaud/skyux/commit/34c8941f19abec185b41997eb56fd3c5f0092d29))

## [9.21.2](https://github.com/blackbaud/skyux/compare/9.21.1...9.21.2) (2024-01-19)


### Bug Fixes

* **components/avatar:** colors used within avatars are accessible ([#1941](https://github.com/blackbaud/skyux/issues/1941)) ([62c69d6](https://github.com/blackbaud/skyux/commit/62c69d60de2cd57172b53cf2340786bb71cf26f1))
* **components/colorpicker:** rgba inputs are properly associated with each other ([#1942](https://github.com/blackbaud/skyux/issues/1942)) ([65d65fa](https://github.com/blackbaud/skyux/commit/65d65fac4b414b16ec527d4f39d6350bde2795b1))
* **components/forms:** reactive form required validator sets required checkbox input ([#1944](https://github.com/blackbaud/skyux/issues/1944)) ([793646a](https://github.com/blackbaud/skyux/commit/793646a10282dbd598bb04efd3ebdd6ba1f8c967))

## [9.21.1](https://github.com/blackbaud/skyux/compare/9.21.0...9.21.1) (2024-01-18)


### Bug Fixes

* **components/ag-grid:** update focus style in data grid ([#1938](https://github.com/blackbaud/skyux/issues/1938)) ([69341df](https://github.com/blackbaud/skyux/commit/69341dfb5cf84f93b4b9c29f2aa5180703e0ddef))
* **components/colorpicker:** updated color picker selection cursors to have accessible color contrast ([#1940](https://github.com/blackbaud/skyux/issues/1940)) ([85e17ad](https://github.com/blackbaud/skyux/commit/85e17adfffda78a5ed21ca926e8152646e26a28c))

## [9.21.0](https://github.com/blackbaud/skyux/compare/9.20.1...9.21.0) (2024-01-12)


### Features

* **components/forms:** checkbox errors easy mode ([#1923](https://github.com/blackbaud/skyux/issues/1923)) ([4e4a039](https://github.com/blackbaud/skyux/commit/4e4a03989cd96ba7c80263f8299ac4c67c036132))
* **components/forms:** form errors test harness ([#1925](https://github.com/blackbaud/skyux/issues/1925)) ([ca59e35](https://github.com/blackbaud/skyux/commit/ca59e355d2ff0b2db59e2a27002e34502bc7daf2))


### Bug Fixes

* **components/datetime:** timepicker overlay prevents unintended keyboard navigation from reaching parent components ([#1929](https://github.com/blackbaud/skyux/issues/1929)) ([a8bd16c](https://github.com/blackbaud/skyux/commit/a8bd16cb89755bcc8fc011817bc32f51354bf809))
* **components/phone-field:** phone field will switch to the correct country when a valid number for that country is given when the dial code matches multiple countries ([#1936](https://github.com/blackbaud/skyux/issues/1936)) ([0b59ed5](https://github.com/blackbaud/skyux/commit/0b59ed5c954de1120fd4dde95b03af3049f45120))

## [9.20.1](https://github.com/blackbaud/skyux/compare/9.20.0...9.20.1) (2024-01-04)


### Bug Fixes

* **components/tiles:** adjust column behavior when wrapped in multiple responsive contexts ([#1921](https://github.com/blackbaud/skyux/issues/1921)) ([8038f60](https://github.com/blackbaud/skyux/commit/8038f60d76a6e7514c4f98ee3ae63f28d3163743))

## [9.20.0](https://github.com/blackbaud/skyux/compare/9.19.1...9.20.0) (2024-01-03)


### Features

* **components/lists:** add content section to paging for accessibility ([#1898](https://github.com/blackbaud/skyux/issues/1898)) ([cd0277f](https://github.com/blackbaud/skyux/commit/cd0277f8a3776eb205b2cec2b755602a310768c3))

## [9.19.1](https://github.com/blackbaud/skyux/compare/9.19.0...9.19.1) (2023-12-22)


### Bug Fixes

* **components/ag-grid:** clarify header sort buttons ([#1917](https://github.com/blackbaud/skyux/issues/1917)) ([d3ba262](https://github.com/blackbaud/skyux/commit/d3ba26255c52ff99b969fc57f3009b818ab2f1f9))
* **components/ag-grid:** remove top border on data-grid ([#1918](https://github.com/blackbaud/skyux/issues/1918)) ([08fa497](https://github.com/blackbaud/skyux/commit/08fa49745dd1252c17cbaebfbb9de5f1ba1297ba))
* **components/popovers:** dropdown position in modal footer ([#1920](https://github.com/blackbaud/skyux/issues/1920)) ([e1e6955](https://github.com/blackbaud/skyux/commit/e1e6955f99484d4b5cff8b3e9e82c5f38a34f131))

## [9.19.0](https://github.com/blackbaud/skyux/compare/9.18.0...9.19.0) (2023-12-13)


### Features

* **components/lookup:** announce autocomplete search result state change ([#1909](https://github.com/blackbaud/skyux/issues/1909)) ([b6d8fd0](https://github.com/blackbaud/skyux/commit/b6d8fd0c1099c117c0910b62cc2ded6903492d12))


### Bug Fixes

* **components/popovers:** adjust dropdown position when at the bottom of the screen ([#1914](https://github.com/blackbaud/skyux/issues/1914)) ([e408250](https://github.com/blackbaud/skyux/commit/e408250526f9dbf04ae12cdbc10979ee449847f8))

## [9.18.0](https://github.com/blackbaud/skyux/compare/9.17.0...9.18.0) (2023-12-13)


### Features

* **components/colorpicker:** adjust interface on smaller screens ([#1905](https://github.com/blackbaud/skyux/issues/1905)) ([f76dca5](https://github.com/blackbaud/skyux/commit/f76dca52b20dfe23f8e410e9bc0085cd56c1eb1f))

## [9.17.0](https://github.com/blackbaud/skyux/compare/9.16.2...9.17.0) (2023-12-11)


### Features

* **components/data-manager:** announce status messages ([#1906](https://github.com/blackbaud/skyux/issues/1906)) ([5d77dc3](https://github.com/blackbaud/skyux/commit/5d77dc397b45f6f160a6b55eb91096e146d22b98))
* **components/indicators:** add sparkle icon ([#1910](https://github.com/blackbaud/skyux/issues/1910)) ([583ef90](https://github.com/blackbaud/skyux/commit/583ef9072a6282a2e28049c257695d25a32e6231))


### Bug Fixes

* **components/data-manager:** don't include sort dropdown in grid views ([#1908](https://github.com/blackbaud/skyux/issues/1908)) ([7f14348](https://github.com/blackbaud/skyux/commit/7f1434810bb1a657196990a9d004000e64af483a))

## [9.16.2](https://github.com/blackbaud/skyux/compare/9.16.1...9.16.2) (2023-12-06)


### Bug Fixes

* **components/theme:** update icon names for variants ([#1903](https://github.com/blackbaud/skyux/issues/1903)) ([c2d38a2](https://github.com/blackbaud/skyux/commit/c2d38a20d1e0dc27cfffe45510aaf4498e46b1c0))

## [9.16.1](https://github.com/blackbaud/skyux/compare/9.16.0...9.16.1) (2023-12-04)


### Bug Fixes

* **components/packages:** simplify style paths ([#1894](https://github.com/blackbaud/skyux/issues/1894)) ([c028575](https://github.com/blackbaud/skyux/commit/c028575db76cee653115b865c513fee0f08692db))
* **components/theme:** update icon variant aliases ([#1901](https://github.com/blackbaud/skyux/issues/1901)) ([275a4cc](https://github.com/blackbaud/skyux/commit/275a4cce0f60c036fa9ac9083ff1a2b3e9adebf1))

## [9.16.0](https://github.com/blackbaud/skyux/compare/9.15.0...9.16.0) (2023-12-01)


### Features

* **components/lookup:** selection modal broadcasts aria status updates when selection changes ([#1886](https://github.com/blackbaud/skyux/issues/1886)) ([84da449](https://github.com/blackbaud/skyux/commit/84da449c9aa14d1aea688c45d9b915c04f06db87))
* **components/lookup:** show more modal broadcasts aria status updates when selection changes ([#1897](https://github.com/blackbaud/skyux/issues/1897)) ([dd465ed](https://github.com/blackbaud/skyux/commit/dd465edd082251f39df123d8cbed6697accd29bb))
* **components/theme:** update to latest icons library ([#1895](https://github.com/blackbaud/skyux/issues/1895)) ([78ac971](https://github.com/blackbaud/skyux/commit/78ac971ed9084a015a014a0f90d82f2187b15a9a))

## [9.15.0](https://github.com/blackbaud/skyux/compare/9.14.1...9.15.0) (2023-11-22)


### Features

* **components/ag-grid:** add template cell renderer ([#1891](https://github.com/blackbaud/skyux/issues/1891)) ([45509c7](https://github.com/blackbaud/skyux/commit/45509c7fcd66ed143c4256f52296905450a0f293))
* **components/data-manager:** add option to enable text highlighting for items matching the search term ([#1893](https://github.com/blackbaud/skyux/issues/1893)) ([4625874](https://github.com/blackbaud/skyux/commit/46258743b4cc5abce65c1c01acd9a62f0d397464))

## [9.14.1](https://github.com/blackbaud/skyux/compare/9.14.0...9.14.1) (2023-11-20)


### Bug Fixes

* **components/flyout:** use local environment injector when opening flyout ([#1890](https://github.com/blackbaud/skyux/issues/1890)) ([a855aac](https://github.com/blackbaud/skyux/commit/a855aacc772a3a103c6d14d76f14b238620f67dc))
* **components/modals:** use local environment injector when opening modal ([#1888](https://github.com/blackbaud/skyux/issues/1888)) ([b552435](https://github.com/blackbaud/skyux/commit/b5524355c42ee110da78ccff6068b755b85045f0))

## [9.14.0](https://github.com/blackbaud/skyux/compare/9.13.1...9.14.0) (2023-11-20)


### Features

* **components/action-bars:** summary action bar announce content changes to screen readers ([#1881](https://github.com/blackbaud/skyux/issues/1881)) ([5a26dc5](https://github.com/blackbaud/skyux/commit/5a26dc52b3299a5b800983c97969934d792773f7))
* **components/indicators:** use more descriptive default ARIA labels for tokens and announce when they are dismissed to screen readers ([#1865](https://github.com/blackbaud/skyux/issues/1865)) ([d4f0cd1](https://github.com/blackbaud/skyux/commit/d4f0cd10dd9697638a79004e0950ca7cb3c98b98))
* **components/popovers:** update dropdown docs and code example for aria label ([#1866](https://github.com/blackbaud/skyux/issues/1866)) ([ef4282c](https://github.com/blackbaud/skyux/commit/ef4282cbadd91d52c81fc727aa9b1023dbd9708b))


### Bug Fixes

* **components/data-manager:** always persist sort sticky settings ([#1871](https://github.com/blackbaud/skyux/issues/1871)) ([55b9a12](https://github.com/blackbaud/skyux/commit/55b9a128124611077289ef53a098a4039a501438))
* **components/modals:** log warning about modal parameters ([#1885](https://github.com/blackbaud/skyux/issues/1885)) ([3b70712](https://github.com/blackbaud/skyux/commit/3b70712749b2c8dddb439b7c4e10542b72141a42))

## [9.13.1](https://github.com/blackbaud/skyux/compare/9.13.0...9.13.1) (2023-11-07)


### Bug Fixes

* **components/core:** prevent ResizeObserver loop error ([#1852](https://github.com/blackbaud/skyux/issues/1852)) ([4fbc5a9](https://github.com/blackbaud/skyux/commit/4fbc5a99c56c00615fc87247f81808503d2e4c0b))

## [9.13.0](https://github.com/blackbaud/skyux/compare/9.12.1...9.13.0) (2023-11-06)


### Features

* **components/theme:** update to icons 6.5.0 ([#1872](https://github.com/blackbaud/skyux/issues/1872)) ([b0b9955](https://github.com/blackbaud/skyux/commit/b0b9955080286e5516b2c44f6a5ed9a29995bb98))


### Bug Fixes

* **components/popovers:** dropdown position not working in firefox ([#1869](https://github.com/blackbaud/skyux/issues/1869)) ([#1873](https://github.com/blackbaud/skyux/issues/1873)) ([c457529](https://github.com/blackbaud/skyux/commit/c4575299e3e069186b7d514bfd633a9ac49eccf0))

## [8.10.9](https://github.com/blackbaud/skyux/compare/8.10.8...8.10.9) (2023-11-03)


### Bug Fixes

* **components/popovers:** dropdown position not working in firefox ([#1869](https://github.com/blackbaud/skyux/issues/1869)) ([6e76cf4](https://github.com/blackbaud/skyux/commit/6e76cf4e72cc3513292d78bf3b15e94a2d19032a))

## [9.12.1](https://github.com/blackbaud/skyux/compare/9.12.0...9.12.1) (2023-10-27)


### Bug Fixes

* **components/lookup:** fit lookup dropdown to viewport ([#1858](https://github.com/blackbaud/skyux/issues/1858)) ([#1859](https://github.com/blackbaud/skyux/issues/1859)) ([d5becfb](https://github.com/blackbaud/skyux/commit/d5becfbd8d0deaa14665db10f2e269c8e151daff))

## [8.10.8](https://github.com/blackbaud/skyux/compare/8.10.7...8.10.8) (2023-10-27)


### Bug Fixes

* **components/lookup:** fit lookup dropdown to viewport ([#1858](https://github.com/blackbaud/skyux/issues/1858)) ([17aff80](https://github.com/blackbaud/skyux/commit/17aff803ea004289fccd86f590f8a0a14c837421))

## [9.12.0](https://github.com/blackbaud/skyux/compare/9.11.0...9.12.0) (2023-10-27)


### Features

* **components/forms:** single file attachment component announces state changes to screen readers ([#1855](https://github.com/blackbaud/skyux/issues/1855)) ([310b966](https://github.com/blackbaud/skyux/commit/310b96658c4d88fb32c43d9c433cdba0f4410801))


### Bug Fixes

* **components/theme:** apply "indeterminate" styles to checkbox inputs only ([#1857](https://github.com/blackbaud/skyux/issues/1857)) ([e8c61d4](https://github.com/blackbaud/skyux/commit/e8c61d4c44ee64b5e858ed7807cd406b13ed19ec))

## [9.11.0](https://github.com/blackbaud/skyux/compare/9.10.0...9.11.0) (2023-10-26)


### Features

* **components/forms:** file attachment component announces state changes to screen readers ([#1841](https://github.com/blackbaud/skyux/issues/1841)) ([9e1e737](https://github.com/blackbaud/skyux/commit/9e1e737a37421c66b190431a2e6a91c454520504))
* **components/lists:** repeater item context menu aria labels are automatically item specific ([#1743](https://github.com/blackbaud/skyux/issues/1743)) ([54ecd43](https://github.com/blackbaud/skyux/commit/54ecd43ac1d2d6fabf306189a613f70cefc72bc2))


### Bug Fixes

* **components/ag-grid:** specify tooltip background color ([#1850](https://github.com/blackbaud/skyux/issues/1850)) ([710f0d1](https://github.com/blackbaud/skyux/commit/710f0d18ee2ce3f8464111e030a7d8d85db09e71)), closes [#1839](https://github.com/blackbaud/skyux/issues/1839)
* **components/lookup:** autocomplete position with nested overflow elements ([#1813](https://github.com/blackbaud/skyux/issues/1813)) ([#1853](https://github.com/blackbaud/skyux/issues/1853)) ([fa857c4](https://github.com/blackbaud/skyux/commit/fa857c4050d7f2b890fbba55bea59a8e28017e9c))

## [8.10.7](https://github.com/blackbaud/skyux/compare/8.10.6...8.10.7) (2023-10-25)


### Bug Fixes

* **components/lookup:** autocomplete position with nested overflow elements ([#1813](https://github.com/blackbaud/skyux/issues/1813)) ([97f5ec5](https://github.com/blackbaud/skyux/commit/97f5ec56e1a8c6c5c7580240b252b91d04ba54ff))

## [9.10.0](https://github.com/blackbaud/skyux/compare/9.9.0...9.10.0) (2023-10-25)


### Features

* **components/config:** add `allowDynamicLoading` to remote module config ([#1843](https://github.com/blackbaud/skyux/issues/1843)) ([f951d3d](https://github.com/blackbaud/skyux/commit/f951d3de769cec14c72fa94757e5993a45d924cd))
* **components/text-editor:** add options to 'Create link' ([#1808](https://github.com/blackbaud/skyux/issues/1808)) ([#1844](https://github.com/blackbaud/skyux/issues/1844)) ([76c7833](https://github.com/blackbaud/skyux/commit/76c78335f2aebaaa3e5625ce87853d794c9f37db))


### Bug Fixes

* **code-examples:** add `sky-switch-icon-group` CSS class to icon radio group code example ([#1842](https://github.com/blackbaud/skyux/issues/1842)) ([b0f68c9](https://github.com/blackbaud/skyux/commit/b0f68c9ee2cb50a98b352a19f090aaf8ef429508))

## [9.9.0](https://github.com/blackbaud/skyux/compare/9.8.0...9.9.0) (2023-10-23)


### Features

* **components/layout:** automatically set box context menu aria label ([#1826](https://github.com/blackbaud/skyux/issues/1826)) ([65fa9a3](https://github.com/blackbaud/skyux/commit/65fa9a33d2b35f2be4d55d34cc8f73b0105f8f28))

## [9.8.0](https://github.com/blackbaud/skyux/compare/9.7.0...9.8.0) (2023-10-20)


### Features

* **components/colorpicker:** update modern border styles for color picker ([#1834](https://github.com/blackbaud/skyux/issues/1834)) ([e3a5457](https://github.com/blackbaud/skyux/commit/e3a54570a83db2cbdc329be8b0036bf1d06f5fe9))
* **components/forms:** add `hintText` to input box ([#1837](https://github.com/blackbaud/skyux/issues/1837)) ([e55756f](https://github.com/blackbaud/skyux/commit/e55756f260034c8098e1c850e6800dac9d3798c2))
* **components/forms:** update modern border styles for toggle switch ([#1835](https://github.com/blackbaud/skyux/issues/1835)) ([607f2e6](https://github.com/blackbaud/skyux/commit/607f2e63b8f91c6f9ae5159f43f8762cb318f71e))
* **components/progress-indicator:** update modern border styles for progress indicators ([#1836](https://github.com/blackbaud/skyux/issues/1836)) ([ec35a5f](https://github.com/blackbaud/skyux/commit/ec35a5f5db6f85d0071c03a11e12f4b817920642))
* **components/theme:** update modern border styles for `sky-switch-control` ([#1827](https://github.com/blackbaud/skyux/issues/1827)) ([abacd60](https://github.com/blackbaud/skyux/commit/abacd6042b7fc508e8569959f8ea5aa58478922b))


### Bug Fixes

* **components/ag-grid:** fix height css expression for wrap-text ([#1833](https://github.com/blackbaud/skyux/issues/1833)) ([b1a317e](https://github.com/blackbaud/skyux/commit/b1a317e7d4ade9a51c34c339093f493160cfbbda)), closes [#1830](https://github.com/blackbaud/skyux/issues/1830)
* **components/config:** update `queryParams` handling to ensure params can be optional ([#1829](https://github.com/blackbaud/skyux/issues/1829)) ([9baa59b](https://github.com/blackbaud/skyux/commit/9baa59b33c064ac1bacd5ed0d8e9565162fcec45))
* **components/forms:** toggle switch `ariaLabel` input gives info on when to be contextual ([#1806](https://github.com/blackbaud/skyux/issues/1806)) ([29446b6](https://github.com/blackbaud/skyux/commit/29446b62023a95347aacd262e59aebef9a7fbe89))

## [9.7.0](https://github.com/blackbaud/skyux/compare/9.6.0...9.7.0) (2023-10-19)


### Features

* add support for `@angular/core@16.2.9` ([#1811](https://github.com/blackbaud/skyux/issues/1811)) ([1885b2a](https://github.com/blackbaud/skyux/commit/1885b2af84d387e421b2d00488ebb19c3748ce19))
* **components/config:** add referenced remote module config ([#1804](https://github.com/blackbaud/skyux/issues/1804)) ([80938b8](https://github.com/blackbaud/skyux/commit/80938b8d3b2b79ba91e651c95e26b3c54bfcd0ad))
* **components/router:** add `queryParams` to `skyHref` directive ([#1800](https://github.com/blackbaud/skyux/issues/1800)) ([#1814](https://github.com/blackbaud/skyux/issues/1814)) ([c7ac082](https://github.com/blackbaud/skyux/commit/c7ac082579dccb83e722f774a482d9f499c86e57))

## [9.6.0](https://github.com/blackbaud/skyux/compare/9.5.1...9.6.0) (2023-10-10)


### Features

* **components/core:** update content info provider to support element IDs, create screen reader label directive ([#1783](https://github.com/blackbaud/skyux/issues/1783)) ([e7c3aaf](https://github.com/blackbaud/skyux/commit/e7c3aafe02eb0414ed72b3c23782214a3d547914))
* **components/lookup:** lookup show more modal native picker configurations include a `selectionDescriptor` which passes context to aria labels and the modal title ([#1797](https://github.com/blackbaud/skyux/issues/1797)) ([e084886](https://github.com/blackbaud/skyux/commit/e0848860591259cf71f838b2a077263f3cc0326d))


### Bug Fixes

* **components/core:** prevent resize observer loop error ([#1790](https://github.com/blackbaud/skyux/issues/1790)) ([#1794](https://github.com/blackbaud/skyux/issues/1794)) ([c30e707](https://github.com/blackbaud/skyux/commit/c30e707a96e42fea0398a19ef39dbe3d8b33e524))
* **components/forms:** toggle switch buttons will no point to the visible label via `aria-labelledby` when the `ariaLabel` input is given ([#1802](https://github.com/blackbaud/skyux/issues/1802)) ([9fab02d](https://github.com/blackbaud/skyux/commit/9fab02d828b3f9ea5f340ac9fddf388b4bf4b598))
* **components/layout:** fix action button responsive behavior in modals ([#1798](https://github.com/blackbaud/skyux/issues/1798)) ([b4b4df0](https://github.com/blackbaud/skyux/commit/b4b4df0b0ed954ea3db724b01e913209be7de98b))
* **components/lookup:** autocomplete position in modal with omnibar ([#1799](https://github.com/blackbaud/skyux/issues/1799)) ([#1801](https://github.com/blackbaud/skyux/issues/1801)) ([8d03883](https://github.com/blackbaud/skyux/commit/8d038836eb1b659a4ecc4e30d24ab2e0a8946b5c))

## [8.10.6](https://github.com/blackbaud/skyux/compare/8.10.5...8.10.6) (2023-10-10)


### Bug Fixes

* **components/core:** prevent resize observer loop error ([#1790](https://github.com/blackbaud/skyux/issues/1790)) ([143431f](https://github.com/blackbaud/skyux/commit/143431f382046ee7d6f258fef741e2f62242248f))
* **components/lookup:** autocomplete position in modal with omnibar ([#1799](https://github.com/blackbaud/skyux/issues/1799)) ([13d4919](https://github.com/blackbaud/skyux/commit/13d4919fa24c9a8dade82226a3914dcb93226137))

## [9.5.1](https://github.com/blackbaud/skyux/compare/9.5.0...9.5.1) (2023-10-09)


### Bug Fixes

* **components/forms:** remove internal flag from character counter harness ([#1791](https://github.com/blackbaud/skyux/issues/1791)) ([730d0ef](https://github.com/blackbaud/skyux/commit/730d0ef9dbd48a4149bb05c834a7d27d280f7ae6))

## [9.5.0](https://github.com/blackbaud/skyux/compare/9.4.1...9.5.0) (2023-10-09)


### Features

* add character counter, input box, and status indicator harnesses ([#1784](https://github.com/blackbaud/skyux/issues/1784)) ([6a55f2d](https://github.com/blackbaud/skyux/commit/6a55f2df05f691d96ff392dc311f904c89f11319))
* **components/data-manager:** data managers include a listDescriptor which passes context to standard items aria labels ([#1775](https://github.com/blackbaud/skyux/issues/1775)) ([fcf1c2f](https://github.com/blackbaud/skyux/commit/fcf1c2f7df989a5b65e321b96b60b26efd06cf8a))
* **components/datetime:** datepicker calendar button aria label is now context specific ([#1788](https://github.com/blackbaud/skyux/issues/1788)) ([2da13fc](https://github.com/blackbaud/skyux/commit/2da13fc946e63df764a14381a78f9e056952de25))
* **components/datetime:** timepicker button aria label is now context specific ([#1789](https://github.com/blackbaud/skyux/issues/1789)) ([9938902](https://github.com/blackbaud/skyux/commit/9938902d76150694d0378fede9b3791a6673d43b))
* **components/lookup:** add selection modals include a `selectionDescriptor` which passes context to aria labels and the modal title ([#1787](https://github.com/blackbaud/skyux/issues/1787)) ([e5de803](https://github.com/blackbaud/skyux/commit/e5de803996fea1095b8a318bf912fb7fb75e7486))

## [9.4.1](https://github.com/blackbaud/skyux/compare/9.4.0...9.4.1) (2023-10-04)


### Bug Fixes

* **components/toast:** `SkyToastService` and `SkyToastLegacyService` add toast instances to the same pool ([#1779](https://github.com/blackbaud/skyux/issues/1779)) ([5372a83](https://github.com/blackbaud/skyux/commit/5372a8306fa4a586942b31cba8c7e0b84d112162))

## [9.4.0](https://github.com/blackbaud/skyux/compare/9.3.1...9.4.0) (2023-10-02)


### Features

* **components/layout:** toolbars include a listDescriptor which passes context to standard items aria labels ([#1747](https://github.com/blackbaud/skyux/issues/1747)) ([3d4f941](https://github.com/blackbaud/skyux/commit/3d4f9414fd87e6f48e7f06c4eb7f11266ad124ba))
* **components/theme:** update to latest @skyux/icons ([#1755](https://github.com/blackbaud/skyux/issues/1755)) ([6532fa8](https://github.com/blackbaud/skyux/commit/6532fa8e8f336f75a6435693b82681a470781f4a))


### Bug Fixes

* **components/colorpicker:** hsla formula should not divide by zero ([#1768](https://github.com/blackbaud/skyux/issues/1768)) ([ae6dc1e](https://github.com/blackbaud/skyux/commit/ae6dc1ed0647d5d552a2bc0c4a14a4b9e860a096))
* **components/core:** numeric pipe now handles undefined values ([#1765](https://github.com/blackbaud/skyux/issues/1765)) ([#1770](https://github.com/blackbaud/skyux/issues/1770)) ([9873961](https://github.com/blackbaud/skyux/commit/9873961a723d713b68d05936e998409062405b82))

## [8.10.5](https://github.com/blackbaud/skyux/compare/8.10.4...8.10.5) (2023-10-02)


### Bug Fixes

* **components/core:** numeric pipe now handles undefined values ([#1765](https://github.com/blackbaud/skyux/issues/1765)) ([fe977d4](https://github.com/blackbaud/skyux/commit/fe977d4d9efb8a7b89596f81f9dcc8817b14c0fc))

## [9.3.1](https://github.com/blackbaud/skyux/compare/9.3.0...9.3.1) (2023-09-28)


### Bug Fixes

* release 9.3.1 ([#1762](https://github.com/blackbaud/skyux/issues/1762)) ([466ddd0](https://github.com/blackbaud/skyux/commit/466ddd07229f51058eb50ac4aad604c7880ceb18))

## [9.3.0](https://github.com/blackbaud/skyux/compare/9.2.1...9.3.0) (2023-09-27)


### Features

* **components/angular-tree-component:** context menu aria labels are automatically node specific ([#1737](https://github.com/blackbaud/skyux/issues/1737)) ([1004462](https://github.com/blackbaud/skyux/commit/1004462719364ece103920f8a8f9f4e94254d490))
* **components/config:** add local dev config ([#1758](https://github.com/blackbaud/skyux/issues/1758)) ([9a14fd8](https://github.com/blackbaud/skyux/commit/9a14fd8cb3b3a00c627977d55f54f4eef671ab7a))
* **components/datetime:** date range picker input aria labels are now context specific ([#1752](https://github.com/blackbaud/skyux/issues/1752)) ([4dc7e2a](https://github.com/blackbaud/skyux/commit/4dc7e2af1400e9443704d04e397931ee8b79de4f))
* **components/lists:** filter button aria label property can be specified ([#1745](https://github.com/blackbaud/skyux/issues/1745)) ([788580e](https://github.com/blackbaud/skyux/commit/788580e6e6c78da2d546591b1be576902098d0e9))
* **components/lists:** sort button aria label property can be specified ([#1746](https://github.com/blackbaud/skyux/issues/1746)) ([089bc11](https://github.com/blackbaud/skyux/commit/089bc114b5ecc704ac14e1f4c2db82a928b2d324))


### Bug Fixes

* **components/ag-grid:** update existing ag grid context menus with aria labels, add new ones ([#1735](https://github.com/blackbaud/skyux/issues/1735)) ([745d8ab](https://github.com/blackbaud/skyux/commit/745d8ab353430b49ffd95d640207340129a6834c))
* ensure all HTML buttons have a type ([#1748](https://github.com/blackbaud/skyux/issues/1748)) ([1a58094](https://github.com/blackbaud/skyux/commit/1a580943ddd113805081b75e7f45306bc2010e58))

### Note

* The release failed part way through the publish process, some packages were not published. Do not use this version.

## [8.10.4](https://github.com/blackbaud/skyux/compare/8.10.3...8.10.4) (2023-09-26)


### Bug Fixes

* **components/phone-field:** new Canadian area codes properly validate ([#1754](https://github.com/blackbaud/skyux/issues/1754)) ([170af61](https://github.com/blackbaud/skyux/commit/170af61d841b9a56d5197b841a9be9f384303cdf))

## [9.2.1](https://github.com/blackbaud/skyux/compare/9.2.0...9.2.1) (2023-09-20)


### Bug Fixes

* release 9.2.1 ([#1738](https://github.com/blackbaud/skyux/issues/1738)) ([1b1e38d](https://github.com/blackbaud/skyux/commit/1b1e38d679eae3dc746d9295c0f31ebc3449150e))

## [9.2.0](https://github.com/blackbaud/skyux/compare/9.1.1...9.2.0) (2023-09-20)


### Features

* **components/core:** add `VERSION` to public exports API; update to `@skyux/icons@6.3.0` ([#1734](https://github.com/blackbaud/skyux/issues/1734)) ([dda1151](https://github.com/blackbaud/skyux/commit/dda11519e70495221d53c0416a86a477d4485604))
* **components/indicators:** icon visual test ([#1168](https://github.com/blackbaud/skyux/issues/1168)) ([#1170](https://github.com/blackbaud/skyux/issues/1170)) ([#1736](https://github.com/blackbaud/skyux/issues/1736)) ([2170ea4](https://github.com/blackbaud/skyux/commit/2170ea4e8d5aa16badf377b043316a67a52d2b0d))
* refactor code examples to use standalone components ([#1728](https://github.com/blackbaud/skyux/issues/1728)) ([65012ce](https://github.com/blackbaud/skyux/commit/65012ce47abea005f233a9df6612586b29d96e73))


### Bug Fixes

* **components/lookup:** reset focus for search result controls when new text entered in input ([#1727](https://github.com/blackbaud/skyux/issues/1727)) ([d2a56d6](https://github.com/blackbaud/skyux/commit/d2a56d672da1b10c26825ffbbed6e6d7b3fd7710))

## [9.2.0](https://github.com/blackbaud/skyux/compare/9.1.1...9.2.0) (2023-09-20)

* The release failed part way through the publish process, some packages were not published. Do not use this version.

## [9.1.1](https://github.com/blackbaud/skyux/compare/9.1.0...9.1.1) (2023-09-15)


### Bug Fixes

* **components/popovers:** update background style for dropdown items ([#1725](https://github.com/blackbaud/skyux/issues/1725)) ([530274e](https://github.com/blackbaud/skyux/commit/530274e0b024fd2693c538dd5a454ad73eb2282d))

## [9.1.0](https://github.com/blackbaud/skyux/compare/9.0.0...9.1.0) (2023-09-14)


### Features

* add support for `@angular/core@16.2.5` ([#1721](https://github.com/blackbaud/skyux/issues/1721)) ([bae7d20](https://github.com/blackbaud/skyux/commit/bae7d20aac018f73176de7b4186e582a6aef46b2))
* **components/http:** add `context` to `skyAuthHttpOptions` and `skyAuthHttpJsonOptions` ([#1723](https://github.com/blackbaud/skyux/issues/1723)) ([cab5fc8](https://github.com/blackbaud/skyux/commit/cab5fc84c42fb57bdc1f022e8df874cc1244ea60))
* **components/theme:** update SKY UX icons to latest versions ([#1720](https://github.com/blackbaud/skyux/issues/1720)) ([3645191](https://github.com/blackbaud/skyux/commit/36451912153274db1e995d36a080fc520aeb2429))

## [9.0.0](https://github.com/blackbaud/skyux/compare/9.0.0-beta.1...9.0.0) (2023-09-13)


### ⚠ BREAKING CHANGES

* **support Angular 16** ([#1525](https://github.com/blackbaud/skyux/issues/1525)) [Angular Update Guide](https://angular.io/guide/update-to-version-16)
* **refactor services provided in "any" to provided in "root"** ([#1641](https://github.com/blackbaud/skyux/issues/1641)) [Angular 15 deprecated services provided in 'any'](https://v15.angular.io/guide/deprecations#angularcore). We refactored all services that were provided in 'any' to provided in 'root' and replaced existing instances of `SkyFlyoutService` and `SkyModalService` with `SkyFlyoutLegacyService` and `SkyModalLegacyService` to avoid introducing breaking changes for our consumers. The `SkyFlyoutLegacyService` and `SkyModalLegacyService` are provided in 'any' but are deprecated and will be removed in a future major version of SKY UX. We recommend you replace the legacy services with `SkyFlyoutService` and `SkyModalService` as soon as possible, but use them to open [standalone components](https://angular.io/guide/standalone-components) instead. The [flyout](https://developer.blackbaud.com/skyux/components/flyout?docs-active-tab=code-examples) and [modal](https://developer.blackbaud.com/skyux/components/modal?docs-active-tab=code-examples) code examples on our documentation site have been updated to use standalone components for your reference.
* **components/ag-grid:** support AG Grid 29 ([#1549](https://github.com/blackbaud/skyux/issues/1549)) Check out AG Grid [29](https://blog.ag-grid.com/whats-new-in-ag-grid-29/), [29.1](https://blog.ag-grid.com/whats-new-in-ag-grid-29-1/), [29.2](https://blog.ag-grid.com/whats-new-in-ag-grid-29-2/), and [29.3](https://blog.ag-grid.com/whats-new-in-ag-grid-29-3/) for more information.
* **components/lookup:** use `click` events for selecting items in an autocomplete or lookup dropdown and only close when clicking outside the dropdown ([#1654](https://github.com/blackbaud/skyux/issues/1654)) Consumers who were firing direct `mousedown` events to the autocomplete or lookup dropdown will need to update their code to fire `click` events instead.
* **components/phone-field:** phone numbers that are valid for a country with the same dial code as the selected country but not the selected country are now properly validated ([#1680](https://github.com/blackbaud/skyux/issues/1680)) Previously, phone numbers may have passed validation incorrectly if they were valid in a country with the same dial code as the selected country but not the selected country. Consumers should be aware of this to handle any user reports of changed behavior.
* **components/popovers:** dropdown menu buttons only specify a default aria-label when configured to be a context menu ([#1712](https://github.com/blackbaud/skyux/issues/1712)) The previous default of `Context menu` was applied to all dropdowns regardless of if the dropdown was a context menu. This change could lead to failing accessibility tests if dropdown menus do not include visible text on the dropdown button. These dropdowns should be updated to provide a contextual accessibility label to the `label` input (i.e. 'Administrative actions for Robert Hernandez').


### Features

* support Angular 16 ([#1525](https://github.com/blackbaud/skyux/issues/1525)) ([65c7caf](https://github.com/blackbaud/skyux/commit/65c7caf6f747265cf2d9b34b2387298682a485b5))
* update `autonumeric`, `dompurify`, `tslib`, and `validator` dependencies ([#1620](https://github.com/blackbaud/skyux/issues/1620)) ([f7e329a](https://github.com/blackbaud/skyux/commit/f7e329a3610917e6906989b4b2a6eaeb07e9410b))
* update `intl-tel-input` and `google-libphonenumber` dependencies ([#1619](https://github.com/blackbaud/skyux/issues/1619)) ([488b799](https://github.com/blackbaud/skyux/commit/488b7994fc2eb7246b531284fee9a396d8c7ea39))
* **components/ag-grid:** `SkyCellType.Date` uses the same date formatting logic as the `SkyDatePipe` ([#1611](https://github.com/blackbaud/skyux/issues/1611)) ([d9c418a](https://github.com/blackbaud/skyux/commit/d9c418a216245fb64ca61399219df5e1133a78ae))
* **components/ag-grid:** provide schematic for AG Grid 29 changes ([#1593](https://github.com/blackbaud/skyux/issues/1593)) ([27ac5eb](https://github.com/blackbaud/skyux/commit/27ac5eb18a3cbac30d678d2f122631429fe1a019))
* **components/ag-grid:** support AG Grid 29 ([#1549](https://github.com/blackbaud/skyux/issues/1549)) ([7e8dd3d](https://github.com/blackbaud/skyux/commit/7e8dd3d3d929178632e8dcfa4d004b7eb5d0fcc1))
* **components/datetime:** datepicker hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1646](https://github.com/blackbaud/skyux/issues/1646)) ([81ac802](https://github.com/blackbaud/skyux/commit/81ac8027e432e1ee2c90e14ed4e80dc334cc02c8))
* **components/datetime:** timepicker hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1644](https://github.com/blackbaud/skyux/issues/1644)) ([23a00c1](https://github.com/blackbaud/skyux/commit/23a00c17425ecb0495243e8733bd11050676df22))
* **components/forms:** remove bottom margin for input box ([#1564](https://github.com/blackbaud/skyux/issues/1564)) ([4a22a4a](https://github.com/blackbaud/skyux/commit/4a22a4a7bf8d94a0f57325d3cceaa7bc3155eb75))
* **components/forms:** remove source property from SkyCheckboxChange and SkyRadioChange ([#1532](https://github.com/blackbaud/skyux/issues/1532)) ([2bd66a5](https://github.com/blackbaud/skyux/commit/2bd66a53b0603ae4d65579dd7b068c2595222e1f))
* **components/lookup:** country field hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1626](https://github.com/blackbaud/skyux/issues/1626)) ([6a5fbb7](https://github.com/blackbaud/skyux/commit/6a5fbb722dbc0571da941ab7e1f13e90fd5d9cfe))
* **components/modals:** make modals responsive containers ([#1682](https://github.com/blackbaud/skyux/issues/1682)) ([09ac208](https://github.com/blackbaud/skyux/commit/09ac2081aabc26af142a7478680e70388f50c48b))
* **components/packages:** add schematic to regenerate i18n resources modules for libraries ([#1677](https://github.com/blackbaud/skyux/issues/1677)) ([ff3bd36](https://github.com/blackbaud/skyux/commit/ff3bd36d7e399d9fb4c911be23fa2608225d65c3))
* **components/packages:** update ag-grid in ng update group ([#1562](https://github.com/blackbaud/skyux/issues/1562)) ([baa5bb9](https://github.com/blackbaud/skyux/commit/baa5bb98f1542cfd7b41fc7196d41ea89b658399))
* **components/pages:** provide schematic for updating `SkyPageComponent` ([#1701](https://github.com/blackbaud/skyux/issues/1701)) ([9907c02](https://github.com/blackbaud/skyux/commit/9907c0247ceb27c65fe3065ce914f32513e15d28))
* **components/phone-field:** phone field hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1643](https://github.com/blackbaud/skyux/issues/1643)) ([7308d9c](https://github.com/blackbaud/skyux/commit/7308d9c645a7d229d2af325e7a12bbfd6c822805))
* **components/tabs:** make all tabs responsive containers ([#1642](https://github.com/blackbaud/skyux/issues/1642)) ([80e77ce](https://github.com/blackbaud/skyux/commit/80e77ced7abbd571f7d73de8737346a44e7b3e01))
* **components/tabs:** sectioned form styling improvements ([#1689](https://github.com/blackbaud/skyux/issues/1689)) ([8093473](https://github.com/blackbaud/skyux/commit/8093473bfcffc9599babd5ce5c5f93a3f94b166f))
* **sdk/eslint-config:** use typescript-eslint version of no-use-before-define ([#1601](https://github.com/blackbaud/skyux/issues/1601)) ([2d60a98](https://github.com/blackbaud/skyux/commit/2d60a98209bbd44feca7caf62c1dd89324fafb30))
* **sdk/testing:** update axe-core peer dependency ([#1690](https://github.com/blackbaud/skyux/issues/1690)) ([c0ac54a](https://github.com/blackbaud/skyux/commit/c0ac54a1be2be64baade226e5aa8cfabd4027f76))


### Bug Fixes

* refactor services provided in "any" to provided in "root" ([#1641](https://github.com/blackbaud/skyux/issues/1641)) ([0ce9cc6](https://github.com/blackbaud/skyux/commit/0ce9cc61d1bb8ed3330e470bddd8861a7645d6a8))
* replace '*' with named exports for the public API ([#1559](https://github.com/blackbaud/skyux/issues/1559)) ([ed3b604](https://github.com/blackbaud/skyux/commit/ed3b6041eebee0fc8498010f1f1d9d514d327731))
* **code-examples:** use standalone components when opened by modal and flyout services ([#1696](https://github.com/blackbaud/skyux/issues/1696)) ([fa572e6](https://github.com/blackbaud/skyux/commit/fa572e6e24a154a4e909a93b10cebff1758af17a))
* **components/ag-grid:** improve schematic for AG Grid 29 changes ([#1675](https://github.com/blackbaud/skyux/issues/1675)) ([16cd189](https://github.com/blackbaud/skyux/commit/16cd1894123dd083223370c7429e109c46bd3c7c))
* **components/ag-grid:** set environment injector when creating the header ([#1586](https://github.com/blackbaud/skyux/issues/1586)) ([c358e2e](https://github.com/blackbaud/skyux/commit/c358e2e08be1884678c64eae0a371d09161337f6))
* **components/angular-tree-component:** node expansion button uses the node name as its aria-label ([#1711](https://github.com/blackbaud/skyux/issues/1711)) ([fbe39bb](https://github.com/blackbaud/skyux/commit/fbe39bb358fe09a2dc1dccdd417430af1fbf3a3d))
* **components/angular-tree-component:** tree view code examples now use context specific accessibility labels and dropdown menu labels ([#1715](https://github.com/blackbaud/skyux/issues/1715)) ([5bef12e](https://github.com/blackbaud/skyux/commit/5bef12e23d02c9019269c4a32fd801798dc9c93e))
* **components/angular-tree-component:** update schematic to work in more cases ([#1708](https://github.com/blackbaud/skyux/issues/1708)) ([ee1e252](https://github.com/blackbaud/skyux/commit/ee1e252a0a6b5343cb6effe25fc8a2f72b7dfd01))
* **components/data-manager:** add providers to column picker modal ([#1685](https://github.com/blackbaud/skyux/issues/1685)) ([3dd7d36](https://github.com/blackbaud/skyux/commit/3dd7d36342adae13d87bd9c97145d62c0f48adac))
* **components/datetime:** remove vertical spacing and fix horizontal padding ([#1662](https://github.com/blackbaud/skyux/issues/1662)) ([3e99165](https://github.com/blackbaud/skyux/commit/3e9916595be6c5bb2920997c47aa11f27b0f1161))
* **components/forms:** easy mode input box inputs default to turning off browser autofill but respect consumer set values ([#1660](https://github.com/blackbaud/skyux/issues/1660)) ([ea951a4](https://github.com/blackbaud/skyux/commit/ea951a4d3328ad1d808c99fe1c490c6a445bc29a))
* **components/indicators:** fix content roles ([#1513](https://github.com/blackbaud/skyux/issues/1513)) ([feaa2de](https://github.com/blackbaud/skyux/commit/feaa2ded5bcbb3a51a38c4eee2478825ac585acc))
* **components/lists:** repeater item spacing in split view ([#1618](https://github.com/blackbaud/skyux/issues/1618)) ([49a912c](https://github.com/blackbaud/skyux/commit/49a912cc1662b27bc201e90ff8c9f3dc9906de62))
* **components/lookup:** use `click` events for selecting items in an autocomplete or lookup dropdown and only close when clicking outside the dropdown ([#1654](https://github.com/blackbaud/skyux/issues/1654)) ([083e6d3](https://github.com/blackbaud/skyux/commit/083e6d3a6d197038093d8f7c2ebf53229b66375e))
* **components/modals:** add support for standalone modal components ([#1563](https://github.com/blackbaud/skyux/issues/1563)) ([d695011](https://github.com/blackbaud/skyux/commit/d6950117edb66eea1a95fc766a4c93bee21de8d6))
* **components/modals:** use environment injector when creating a modal component ([#1591](https://github.com/blackbaud/skyux/issues/1591)) ([528946d](https://github.com/blackbaud/skyux/commit/528946d68ead0aa2088c7d7cd89f8cd770ad8fc5))
* **components/modals:** use optional injector for `SkyModalConfiguration` ([#1615](https://github.com/blackbaud/skyux/issues/1615)) ([ac86119](https://github.com/blackbaud/skyux/commit/ac86119697e039d02475400e4072cedaa92514c1))
* **components/packages:** replace '@circlon/angular-tree-component' import paths ([#1560](https://github.com/blackbaud/skyux/issues/1560)) ([2d0cfa0](https://github.com/blackbaud/skyux/commit/2d0cfa0ac16954b4060dd1964b8f09da98989458))
* **components/packages:** update schematic version numbers and add @skyux/popovers dependency ([#1555](https://github.com/blackbaud/skyux/issues/1555)) ([2d59800](https://github.com/blackbaud/skyux/commit/2d598005514657e7101b5e7b50ece10b11e47ef9))
* **components/pages:** `lastAccessed` property on the `SkyRecentLink` interface is more descriptive ([#1673](https://github.com/blackbaud/skyux/issues/1673)) ([5b0a47a](https://github.com/blackbaud/skyux/commit/5b0a47a948d97c82b3f871c0a39b9f2f3f5d5544))
* **components/pages:** update schematic to handle more cases ([#1709](https://github.com/blackbaud/skyux/issues/1709)) ([e868e08](https://github.com/blackbaud/skyux/commit/e868e08208b0f4e9a4ce58363d44f557a73e2fa2))
* **components/phone-field:** phone numbers that are valid for a country with the same dial code as the selected country but not the selected country are now properly validated ([#1680](https://github.com/blackbaud/skyux/issues/1680)) ([16ab192](https://github.com/blackbaud/skyux/commit/16ab192089464e7591e01d9d29e7b0eb3f7a7386))
* **components/popovers:** dropdown menu buttons only specify a default aria-label when configured to be a context menu ([#1712](https://github.com/blackbaud/skyux/issues/1712)) ([cfa4e18](https://github.com/blackbaud/skyux/commit/cfa4e188d7dc23d2081ae1cacd996304bae20092))
* **components/split-view:** update split view drawer and active item styling ([#1655](https://github.com/blackbaud/skyux/issues/1655)) ([b347dab](https://github.com/blackbaud/skyux/commit/b347dab60136345e97d970afb816012551fef793))
* **components/split-view:** use correct spacing class in examples ([#1613](https://github.com/blackbaud/skyux/issues/1613)) ([880332f](https://github.com/blackbaud/skyux/commit/880332f1be065780c1502d9fd207d902b4893302))
* **components/tabs:** fixed tab permalink back button behavior ([#1698](https://github.com/blackbaud/skyux/issues/1698)) ([39472f4](https://github.com/blackbaud/skyux/commit/39472f45ef2d9253341ee162170d73a25c88274f))
* **components/tabs:** use `replaceState()` for default tab permalink ([#1705](https://github.com/blackbaud/skyux/issues/1705)) ([3c1a0ab](https://github.com/blackbaud/skyux/commit/3c1a0ab4cadce05efe9b136849dc7ff01f5030fc))
* **components/tabs:** vertical tab modern theme spacing has been updated to match design specifications ([51089df](https://github.com/blackbaud/skyux/commit/51089dfd5932c272cef9e5c8bfeb37adcd2787f3))


### Deprecations

* **components/indicators:** deprecate icon `iconType` input ([#1659](https://github.com/blackbaud/skyux/issues/1659)) ([af1e3fa](https://github.com/blackbaud/skyux/commit/af1e3fa02edd4ff5fab6d3f3981ad93f453e05c0)) SKY UX icons will be used by default and Font Awesome icons will be used as a fallback.
* **components/lookup:** inputs to set autcomplete HTML attributes on the autocomplete, lookup, and country field components have been deprecated ([#1668](https://github.com/blackbaud/skyux/issues/1668)) ([464fe29](https://github.com/blackbaud/skyux/commit/464fe29986a493ba69efb61e26821e52186a8b49)) By default, browser autocomplete is turned off for these fields, and the ability to override that setting will be removed in a future version.

## [9.0.0-beta.1](https://github.com/blackbaud/skyux/compare/9.0.0-beta.0...9.0.0-beta.1) (2023-09-12)


### ⚠ BREAKING CHANGES

* **components/popovers:** dropdown menu buttons only specify a default aria-label when configured to be a context menu ([#1712](https://github.com/blackbaud/skyux/issues/1712))

### Bug Fixes

* **code-examples:** use standalone components when opened by modal and flyout services ([#1696](https://github.com/blackbaud/skyux/issues/1696)) ([fa572e6](https://github.com/blackbaud/skyux/commit/fa572e6e24a154a4e909a93b10cebff1758af17a))
* **components/angular-tree-component:** node expansion button uses the node name as its aria-label ([#1711](https://github.com/blackbaud/skyux/issues/1711)) ([fbe39bb](https://github.com/blackbaud/skyux/commit/fbe39bb358fe09a2dc1dccdd417430af1fbf3a3d))
* **components/angular-tree-component:** update schematic to work in more cases ([#1708](https://github.com/blackbaud/skyux/issues/1708)) ([ee1e252](https://github.com/blackbaud/skyux/commit/ee1e252a0a6b5343cb6effe25fc8a2f72b7dfd01))
* **components/pages:** update schematic to handle more cases ([#1709](https://github.com/blackbaud/skyux/issues/1709)) ([e868e08](https://github.com/blackbaud/skyux/commit/e868e08208b0f4e9a4ce58363d44f557a73e2fa2))
* **components/popovers:** dropdown menu buttons only specify a default aria-label when configured to be a context menu ([#1712](https://github.com/blackbaud/skyux/issues/1712)) ([cfa4e18](https://github.com/blackbaud/skyux/commit/cfa4e188d7dc23d2081ae1cacd996304bae20092))
* **components/tabs:** use `replaceState()` for default tab permalink ([#1705](https://github.com/blackbaud/skyux/issues/1705)) ([3c1a0ab](https://github.com/blackbaud/skyux/commit/3c1a0ab4cadce05efe9b136849dc7ff01f5030fc))

## [9.0.0-beta.0](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.10...9.0.0-beta.0) (2023-09-11)


### ⚠ BREAKING CHANGES

* **components/phone-field:** phone numbers that are valid for a country with the same dial code as the selected country but not the selected country are now properly validated ([#1680](https://github.com/blackbaud/skyux/issues/1680))

### Features

* **components/modals:** make modals responsive containers ([#1682](https://github.com/blackbaud/skyux/issues/1682)) ([09ac208](https://github.com/blackbaud/skyux/commit/09ac2081aabc26af142a7478680e70388f50c48b))
* **components/pages:** provide schematic for updating `SkyPageComponent` ([#1701](https://github.com/blackbaud/skyux/issues/1701)) ([9907c02](https://github.com/blackbaud/skyux/commit/9907c0247ceb27c65fe3065ce914f32513e15d28))
* **components/tabs:** sectioned form styling improvements ([#1689](https://github.com/blackbaud/skyux/issues/1689)) ([8093473](https://github.com/blackbaud/skyux/commit/8093473bfcffc9599babd5ce5c5f93a3f94b166f))
* **sdk/testing:** update axe-core peer dependency ([#1690](https://github.com/blackbaud/skyux/issues/1690)) ([c0ac54a](https://github.com/blackbaud/skyux/commit/c0ac54a1be2be64baade226e5aa8cfabd4027f76))


### Bug Fixes

* **components/data-manager:** add providers to column picker modal ([#1685](https://github.com/blackbaud/skyux/issues/1685)) ([3dd7d36](https://github.com/blackbaud/skyux/commit/3dd7d36342adae13d87bd9c97145d62c0f48adac))
* **components/datetime:** remove vertical spacing and fix horizontal padding ([#1662](https://github.com/blackbaud/skyux/issues/1662)) ([3e99165](https://github.com/blackbaud/skyux/commit/3e9916595be6c5bb2920997c47aa11f27b0f1161))
* **components/lookup:** fix dropdown position in Safari on iOS ([#1665](https://github.com/blackbaud/skyux/issues/1665)) ([#1691](https://github.com/blackbaud/skyux/issues/1691)) ([ceacb40](https://github.com/blackbaud/skyux/commit/ceacb401adf3fb5d5863f9f9029ea088d2b0d984))
* **components/phone-field:** phone numbers that are valid for a country with the same dial code as the selected country but not the selected country are now properly validated ([#1680](https://github.com/blackbaud/skyux/issues/1680)) ([16ab192](https://github.com/blackbaud/skyux/commit/16ab192089464e7591e01d9d29e7b0eb3f7a7386))
* **components/tabs:** fixed tab permalink back button behavior ([#1698](https://github.com/blackbaud/skyux/issues/1698)) ([39472f4](https://github.com/blackbaud/skyux/commit/39472f45ef2d9253341ee162170d73a25c88274f))

## [8.10.3](https://github.com/blackbaud/skyux/compare/8.10.2...8.10.3) (2023-09-08)


### Bug Fixes

* **components/lookup:** fix dropdown position in Safari on iOS ([#1665](https://github.com/blackbaud/skyux/issues/1665)) ([88c7cb3](https://github.com/blackbaud/skyux/commit/88c7cb310bf2bdf8eba2fe53a961747dbe9319bd))

## [9.0.0-alpha.10](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.9...9.0.0-alpha.10) (2023-09-07)


### ⚠ BREAKING CHANGES

* **components/lookup:** use `click` events for selecting items in an autocomplete or lookup dropdown and only close when clicking outside the dropdown ([#1654](https://github.com/blackbaud/skyux/issues/1654))

### Features

* **components/packages:** add schematic to regenerate i18n resources modules for libraries ([#1677](https://github.com/blackbaud/skyux/issues/1677)) ([ff3bd36](https://github.com/blackbaud/skyux/commit/ff3bd36d7e399d9fb4c911be23fa2608225d65c3))


### Bug Fixes

* **components/ag-grid:** improve schematic for AG Grid 29 changes ([#1675](https://github.com/blackbaud/skyux/issues/1675)) ([16cd189](https://github.com/blackbaud/skyux/commit/16cd1894123dd083223370c7429e109c46bd3c7c))
* **components/forms:** easy mode input box inputs default to turning off browser autofill but respect consumer set values ([#1660](https://github.com/blackbaud/skyux/issues/1660)) ([ea951a4](https://github.com/blackbaud/skyux/commit/ea951a4d3328ad1d808c99fe1c490c6a445bc29a))
* **components/lookup:** use `click` events for selecting items in an autocomplete or lookup dropdown and only close when clicking outside the dropdown ([#1654](https://github.com/blackbaud/skyux/issues/1654)) ([083e6d3](https://github.com/blackbaud/skyux/commit/083e6d3a6d197038093d8f7c2ebf53229b66375e))
* **components/pages:** `lastAccessed` property on the `SkyRecentLink` interface is more descriptive ([#1673](https://github.com/blackbaud/skyux/issues/1673)) ([5b0a47a](https://github.com/blackbaud/skyux/commit/5b0a47a948d97c82b3f871c0a39b9f2f3f5d5544))


### Deprecations

* **components/indicators:** deprecate icon `iconType` input ([#1659](https://github.com/blackbaud/skyux/issues/1659)) ([af1e3fa](https://github.com/blackbaud/skyux/commit/af1e3fa02edd4ff5fab6d3f3981ad93f453e05c0))
* **components/lookup:** inputs to set autcomplete HTML attributes on the autocomplete, lookup, and country field components have been deprecated ([#1668](https://github.com/blackbaud/skyux/issues/1668)) ([464fe29](https://github.com/blackbaud/skyux/commit/464fe29986a493ba69efb61e26821e52186a8b49))

## [8.10.2](https://github.com/blackbaud/skyux/compare/8.10.1...8.10.2) (2023-09-05)


### Bug Fixes

* **components/layout:** fix action button margins in responsive containers ([#1661](https://github.com/blackbaud/skyux/issues/1661)) ([c51f45c](https://github.com/blackbaud/skyux/commit/c51f45c34a5a25b14bef75026b601245694e0a50))

## [9.0.0-alpha.9](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.8...9.0.0-alpha.9) (2023-08-31)


### ⚠ BREAKING CHANGES

* **components/datetime:** timepicker hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1644](https://github.com/blackbaud/skyux/issues/1644))
* **components/datetime:** datepicker hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1646](https://github.com/blackbaud/skyux/issues/1646))
* **components/phone-field:** phone field hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1643](https://github.com/blackbaud/skyux/issues/1643))

### Features

* **components/datetime:** datepicker hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1646](https://github.com/blackbaud/skyux/issues/1646)) ([81ac802](https://github.com/blackbaud/skyux/commit/81ac8027e432e1ee2c90e14ed4e80dc334cc02c8))
* **components/datetime:** timepicker hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1644](https://github.com/blackbaud/skyux/issues/1644)) ([23a00c1](https://github.com/blackbaud/skyux/commit/23a00c17425ecb0495243e8733bd11050676df22))
* **components/phone-field:** phone field hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1643](https://github.com/blackbaud/skyux/issues/1643)) ([7308d9c](https://github.com/blackbaud/skyux/commit/7308d9c645a7d229d2af325e7a12bbfd6c822805))
* **components/tabs:** make all tabs responsive containers ([#1642](https://github.com/blackbaud/skyux/issues/1642)) ([80e77ce](https://github.com/blackbaud/skyux/commit/80e77ced7abbd571f7d73de8737346a44e7b3e01))


### Bug Fixes

* **components/forms:** update file attachment accessibility and visual labels on the input for linking to a file to be more descriptive ([#1625](https://github.com/blackbaud/skyux/issues/1625)) ([#1647](https://github.com/blackbaud/skyux/issues/1647)) ([c7d54ef](https://github.com/blackbaud/skyux/commit/c7d54ef25dced024d8ae59bab8e2f6e94252bd68))
* **components/forms:** updated single file attachment to use more descriptive aria labels ([#1630](https://github.com/blackbaud/skyux/issues/1630)) ([#1651](https://github.com/blackbaud/skyux/issues/1651)) ([928aaa8](https://github.com/blackbaud/skyux/commit/928aaa83b7dc866440642122a809a6325932df37))
* **components/layout:** fix action button margins in responsive containers ([#1661](https://github.com/blackbaud/skyux/issues/1661)) ([#1664](https://github.com/blackbaud/skyux/issues/1664)) ([ca19bc6](https://github.com/blackbaud/skyux/commit/ca19bc6e22b165033c44ad2d1652c74140001888))
* **components/lookup:** fix regression for lookup in modal ([#1656](https://github.com/blackbaud/skyux/issues/1656)) ([#1657](https://github.com/blackbaud/skyux/issues/1657)) ([301044e](https://github.com/blackbaud/skyux/commit/301044ee5fde820830b202ffa63f01eb33c392e5))
* **components/split-view:** update split view drawer and active item styling ([#1655](https://github.com/blackbaud/skyux/issues/1655)) ([b347dab](https://github.com/blackbaud/skyux/commit/b347dab60136345e97d970afb816012551fef793))
* refactor services provided in "any" to provided in "root" ([#1641](https://github.com/blackbaud/skyux/issues/1641)) ([0ce9cc6](https://github.com/blackbaud/skyux/commit/0ce9cc61d1bb8ed3330e470bddd8861a7645d6a8))

## [8.10.1](https://github.com/blackbaud/skyux/compare/8.10.0...8.10.1) (2023-08-29)


### Bug Fixes

* **components/forms:** update file attachment accessibility and visual labels on the input for linking to a file to be more descriptive ([#1625](https://github.com/blackbaud/skyux/issues/1625)) ([0dd6f46](https://github.com/blackbaud/skyux/commit/0dd6f46a75ead31a3f6b5dd81113e537955a11f8))
* **components/forms:** updated single file attachment to use more descriptive aria labels ([#1630](https://github.com/blackbaud/skyux/issues/1630)) ([0437c1e](https://github.com/blackbaud/skyux/commit/0437c1e4b372436d0b647fcb052769fdf3b2e581))
* **components/lookup:** fix regression for lookup in modal ([#1656](https://github.com/blackbaud/skyux/issues/1656)) ([d85409f](https://github.com/blackbaud/skyux/commit/d85409fddad23bf89b5fbc67f6fbcd8bf299152d))

## [9.0.0-alpha.8](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.7...9.0.0-alpha.8) (2023-08-24)


### ⚠ BREAKING CHANGES

* **components/tabs:** vertical tab modern theme spacing has been updated to match design specifications
* **components/lookup:** country field hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1626](https://github.com/blackbaud/skyux/issues/1626))

### Features

* **components/forms:** remove bottom margin for input box ([#1564](https://github.com/blackbaud/skyux/issues/1564)) ([4a22a4a](https://github.com/blackbaud/skyux/commit/4a22a4a7bf8d94a0f57325d3cceaa7bc3155eb75))
* **components/lookup:** country field hardcoded `aria-label` is removed and the label should now be provided through a wrapping input box ([#1626](https://github.com/blackbaud/skyux/issues/1626)) ([6a5fbb7](https://github.com/blackbaud/skyux/commit/6a5fbb722dbc0571da941ab7e1f13e90fd5d9cfe))


### Bug Fixes

* **components/lists:** repeater item spacing in split view ([#1618](https://github.com/blackbaud/skyux/issues/1618)) ([49a912c](https://github.com/blackbaud/skyux/commit/49a912cc1662b27bc201e90ff8c9f3dc9906de62))
* **components/tabs:** vertical tab modern theme spacing has been updated to match design specifications ([51089df](https://github.com/blackbaud/skyux/commit/51089dfd5932c272cef9e5c8bfeb37adcd2787f3))

## [8.10.0](https://github.com/blackbaud/skyux/compare/8.9.0...8.10.0) (2023-08-24)


### Features

* **components/lookup:** add ability to set `aria-label` and `aria-labelledby` attributes on the search component ([#1622](https://github.com/blackbaud/skyux/issues/1622)) ([5ddb569](https://github.com/blackbaud/skyux/commit/5ddb56991d43b16d6b5715e603141364fd64dd24))
* **sdk/eslint-config:** use typescript-eslint version of no-use-before-define ([#1601](https://github.com/blackbaud/skyux/issues/1601)) ([#1604](https://github.com/blackbaud/skyux/issues/1604)) ([666f002](https://github.com/blackbaud/skyux/commit/666f002aec964806a8bcdddbf40127b051c0fdc7))


### Bug Fixes

* **components/tabs:** remove responsive container behavior from tabs ([#1636](https://github.com/blackbaud/skyux/issues/1636)) ([92fbcdb](https://github.com/blackbaud/skyux/commit/92fbcdbdfaa0a65448903651ecea3e512877d36d))

## [9.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.6...9.0.0-alpha.7) (2023-08-23)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** `SkyCellType.Date` uses the same date formatting logic as the `SkyDatePipe` ([#1611](https://github.com/blackbaud/skyux/issues/1611))

### Features

* **components/ag-grid:** `SkyCellType.Date` uses the same date formatting logic as the `SkyDatePipe` ([#1611](https://github.com/blackbaud/skyux/issues/1611)) ([d9c418a](https://github.com/blackbaud/skyux/commit/d9c418a216245fb64ca61399219df5e1133a78ae))
* **components/lookup:** add ability to set `aria-label` and `aria-labelledby` attributes on the search component ([#1622](https://github.com/blackbaud/skyux/issues/1622)) ([#1624](https://github.com/blackbaud/skyux/issues/1624)) ([2ad8953](https://github.com/blackbaud/skyux/commit/2ad89538c57ba55d889111371381c59cd5d529f8))
* update `autonumeric`, `dompurify`, `tslib`, and `validator` dependencies ([#1620](https://github.com/blackbaud/skyux/issues/1620)) ([f7e329a](https://github.com/blackbaud/skyux/commit/f7e329a3610917e6906989b4b2a6eaeb07e9410b))
* update `intl-tel-input` and `google-libphonenumber` dependencies ([#1619](https://github.com/blackbaud/skyux/issues/1619)) ([488b799](https://github.com/blackbaud/skyux/commit/488b7994fc2eb7246b531284fee9a396d8c7ea39))


### Reverts

* move services from module providers to `providedIn: 'any'` ([#1621](https://github.com/blackbaud/skyux/issues/1621)) ([ad870aa](https://github.com/blackbaud/skyux/commit/ad870aaf5092cadecac33452ef2cdb1d2b4ccdd4))

## [9.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.5...9.0.0-alpha.6) (2023-08-21)


### Features

* **components/ag-grid:** provide schematic for AG Grid 29 changes ([#1593](https://github.com/blackbaud/skyux/issues/1593)) ([27ac5eb](https://github.com/blackbaud/skyux/commit/27ac5eb18a3cbac30d678d2f122631429fe1a019))
* **sdk/testing:** support axe-core 4.7 ([#1494](https://github.com/blackbaud/skyux/issues/1494)) ([#1607](https://github.com/blackbaud/skyux/issues/1607)) ([0a82e99](https://github.com/blackbaud/skyux/commit/0a82e99f71d04af135359e63854516d9a5150c1a))


### Bug Fixes

* **components/modals:** use optional injector for `SkyModalConfiguration` ([#1615](https://github.com/blackbaud/skyux/issues/1615)) ([ac86119](https://github.com/blackbaud/skyux/commit/ac86119697e039d02475400e4072cedaa92514c1))
* **components/split-view:** use correct spacing class in examples ([#1613](https://github.com/blackbaud/skyux/issues/1613)) ([880332f](https://github.com/blackbaud/skyux/commit/880332f1be065780c1502d9fd207d902b4893302))

## [8.9.0](https://github.com/blackbaud/skyux/compare/8.8.1...8.9.0) (2023-08-18)


### Features

* **sdk/testing:** support axe-core 4.7 ([#1494](https://github.com/blackbaud/skyux/issues/1494)) ([1481956](https://github.com/blackbaud/skyux/commit/14819562eb7a781ae74081e309f256e2973dc6ba))

## [9.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.4...9.0.0-alpha.5) (2023-08-17)


### ⚠ BREAKING CHANGES

* **components/toast:** The `SkyToastService` cannot be used in isolation; any component that injects `SkyToastService` must also import `SkyToastModule` into its module's providers.
* **components/flyout:** The `SkyFlyoutService` cannot be used in isolation; any component that injects `SkyFlyoutService` must also import `SkyFlyoutModule` into its module's providers.
* **components/core:** The `SkyNumericService` cannot be used in isolation; any component that injects `SkyNumericService` must also import `SkyNumericModule` into its module's providers.
* **components/indicators:** The `SkyWaitService` cannot be used in isolation; any component that injects `SkyWaitService` must also import `SkyWaitModule` into its module's providers.
* **components/lookup:** The `SkySelectionModalService` cannot be used in isolation; any component that injects `SkySelectionModalService` must also import `SkySelectionModalModule` into its module's providers.
* **components/ag-grid:** move `SkyAgGridService` to `SkyAgGridModule` providers ([#1576](https://github.com/blackbaud/skyux/issues/1576))
* **components/a11y:** The SkySkipLinkService cannot be used in isolation; any component that injects SkySkipLinkService must also import SkySkipLinkModule into its module's providers.

### Features

* **components/a11y:** move SkySkipLinkService to SkySkipLinkModule module providers ([#1573](https://github.com/blackbaud/skyux/issues/1573)) ([e970f12](https://github.com/blackbaud/skyux/commit/e970f129c4ed81308df7b14647463c5b66e95df2))
* **components/ag-grid:** move `SkyAgGridService` to `SkyAgGridModule` providers ([#1576](https://github.com/blackbaud/skyux/issues/1576)) ([a55f51d](https://github.com/blackbaud/skyux/commit/a55f51dd0712ff4ba66ab8f89b9537a8a0339409))
* **components/pages:** make page component a responsive container ([#1552](https://github.com/blackbaud/skyux/issues/1552)) ([#1590](https://github.com/blackbaud/skyux/issues/1590)) ([17d104b](https://github.com/blackbaud/skyux/commit/17d104b449f0bc6709008434d9d2bc654ed1897f))
* **sdk/eslint-config:** use typescript-eslint version of no-use-before-define ([#1601](https://github.com/blackbaud/skyux/issues/1601)) ([2d60a98](https://github.com/blackbaud/skyux/commit/2d60a98209bbd44feca7caf62c1dd89324fafb30))


### Bug Fixes

* **components/ag-grid:** call stop editing callback in popup editors ([#1548](https://github.com/blackbaud/skyux/issues/1548)) ([#1605](https://github.com/blackbaud/skyux/issues/1605)) ([9a3ab54](https://github.com/blackbaud/skyux/commit/9a3ab5471e19bbde469612d6b951b73a3b2b68b6))
* **components/ag-grid:** set environment injector when creating the header ([#1586](https://github.com/blackbaud/skyux/issues/1586)) ([c358e2e](https://github.com/blackbaud/skyux/commit/c358e2e08be1884678c64eae0a371d09161337f6))
* **components/core:** move `SkyNumericService` to `SkyNumericModule` providers ([#1584](https://github.com/blackbaud/skyux/issues/1584)) ([22b3902](https://github.com/blackbaud/skyux/commit/22b390278f9d89ce65265e92c2800d40e8dae56e))
* **components/flyout:** move `SkyFlyoutService` to `SkyFlyoutModule` providers ([#1583](https://github.com/blackbaud/skyux/issues/1583)) ([05f57db](https://github.com/blackbaud/skyux/commit/05f57db1d0c476ca553fadace4de0572e6a67d65))
* **components/indicators:** move `SkyWaitService` to `SkyWaitModule` providers ([#1585](https://github.com/blackbaud/skyux/issues/1585)) ([24147fa](https://github.com/blackbaud/skyux/commit/24147faffa04b50e113080b55138c4ad8039b06e))
* **components/lookup:** move `SkySelectionModalService` to `SkySelectionModalModule` providers ([#1589](https://github.com/blackbaud/skyux/issues/1589)) ([bd06749](https://github.com/blackbaud/skyux/commit/bd06749272162c7e59f27226614f09f8caa7d8ca))
* **components/modals:** use environment injector when creating a modal component ([#1591](https://github.com/blackbaud/skyux/issues/1591)) ([528946d](https://github.com/blackbaud/skyux/commit/528946d68ead0aa2088c7d7cd89f8cd770ad8fc5))
* **components/split-view:** clarify split-view footer uses and remove the workspace header from the public documentation ([#1577](https://github.com/blackbaud/skyux/issues/1577)) ([#1587](https://github.com/blackbaud/skyux/issues/1587)) ([2e2d164](https://github.com/blackbaud/skyux/commit/2e2d1643d44c233b2a703bb4efa7882dbcd53327))
* **components/toast:** move `SkyToastService` to `SkyToastModule` providers ([#1581](https://github.com/blackbaud/skyux/issues/1581)) ([2457559](https://github.com/blackbaud/skyux/commit/2457559e7fffe16a77b0e6230427d2fa88a27bd8))

## [8.8.1](https://github.com/blackbaud/skyux/compare/8.8.0...8.8.1) (2023-08-17)


### Bug Fixes

* **components/ag-grid:** update documentation generation ([#1600](https://github.com/blackbaud/skyux/issues/1600)) ([9ae53952](https://github.com/blackbaud/skyux/commit/9ae5395260e7bce3701ee57ed2230687e35b5d7f))
* **components/ag-grid:** call stop editing callback in popup editors ([#1548](https://github.com/blackbaud/skyux/issues/1548)) ([f1dbfb0](https://github.com/blackbaud/skyux/commit/f1dbfb0eda0789544e2d14de2787b91ecf81f86f))

## [8.8.0](https://github.com/blackbaud/skyux/compare/8.7.2...8.8.0) (2023-08-15)


### Features

* **components/pages:** make page component a responsive container ([#1552](https://github.com/blackbaud/skyux/issues/1552)) ([dc2584a](https://github.com/blackbaud/skyux/commit/dc2584a338d1ef964743192b58ea944460a70b90))


### Bug Fixes

* **components/split-view:** clarify split-view footer uses and remove the workspace header from the public documentation ([#1577](https://github.com/blackbaud/skyux/issues/1577)) ([1a94919](https://github.com/blackbaud/skyux/commit/1a94919e43b41860bdc305ef12e05d8a53d9be53))

## [9.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.3...9.0.0-alpha.4) (2023-08-11)


### ⚠ BREAKING CHANGES

* **components/i18n:** move SkyLibResourcesService to SkyI18nModule providers ([#1568](https://github.com/blackbaud/skyux/issues/1568))

### Bug Fixes

* **components/i18n:** move SkyLibResourcesService to SkyI18nModule providers ([#1568](https://github.com/blackbaud/skyux/issues/1568)) ([43f92d0](https://github.com/blackbaud/skyux/commit/43f92d0bed32104fc05bf3dcd5fc2f30fe606dfc))

## [9.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.2...9.0.0-alpha.3) (2023-08-10)


### Bug Fixes

* **components/modals:** add support for standalone modal components ([#1563](https://github.com/blackbaud/skyux/issues/1563)) ([d695011](https://github.com/blackbaud/skyux/commit/d6950117edb66eea1a95fc766a4c93bee21de8d6))

## [9.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.1...9.0.0-alpha.2) (2023-08-09)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** support AG Grid 29 ([#1549](https://github.com/blackbaud/skyux/issues/1549))

### Features

* **components/ag-grid:** support AG Grid 29 ([#1549](https://github.com/blackbaud/skyux/issues/1549)) ([7e8dd3d](https://github.com/blackbaud/skyux/commit/7e8dd3d3d929178632e8dcfa4d004b7eb5d0fcc1))
* **components/packages:** update ag-grid in ng update group ([#1562](https://github.com/blackbaud/skyux/issues/1562)) ([baa5bb9](https://github.com/blackbaud/skyux/commit/baa5bb98f1542cfd7b41fc7196d41ea89b658399))


### Bug Fixes

* **components/packages:** replace '@circlon/angular-tree-component' import paths ([#1560](https://github.com/blackbaud/skyux/issues/1560)) ([2d0cfa0](https://github.com/blackbaud/skyux/commit/2d0cfa0ac16954b4060dd1964b8f09da98989458))
* replace '*' with named exports for the public API ([#1559](https://github.com/blackbaud/skyux/issues/1559)) ([ed3b604](https://github.com/blackbaud/skyux/commit/ed3b6041eebee0fc8498010f1f1d9d514d327731))

## [8.7.2](https://github.com/blackbaud/skyux/compare/8.7.1...8.7.2) (2023-08-08)


### Bug Fixes

* **components/forms:** fix input/label association in input box code example ([#1550](https://github.com/blackbaud/skyux/issues/1550)) ([bf12fb1](https://github.com/blackbaud/skyux/commit/bf12fb1169d17ba24100764e26a61247c91e667a))

## [9.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/9.0.0-alpha.0...9.0.0-alpha.1) (2023-08-08)


### ⚠ BREAKING CHANGES

* **components/forms:** remove source property from SkyCheckboxChange and SkyRadioChange ([#1532](https://github.com/blackbaud/skyux/issues/1532))

### Features

* **components/forms:** remove source property from SkyCheckboxChange and SkyRadioChange ([#1532](https://github.com/blackbaud/skyux/issues/1532)) ([2bd66a5](https://github.com/blackbaud/skyux/commit/2bd66a53b0603ae4d65579dd7b068c2595222e1f))


### Bug Fixes

* **components/forms:** fix input/label association in input box code example ([#1550](https://github.com/blackbaud/skyux/issues/1550)) ([#1554](https://github.com/blackbaud/skyux/issues/1554)) ([f090a5a](https://github.com/blackbaud/skyux/commit/f090a5a7b0f42dda7927becbe6178e2b5e951fe7))
* **components/lookup:** set input box height to match other field types ([#1491](https://github.com/blackbaud/skyux/issues/1491)) ([#1531](https://github.com/blackbaud/skyux/issues/1531)) ([8df51f7](https://github.com/blackbaud/skyux/commit/8df51f755db3a1e2a1a9f079a92cc574e9209c45))
* **components/packages:** update schematic version numbers and add @skyux/popovers dependency ([#1555](https://github.com/blackbaud/skyux/issues/1555)) ([2d59800](https://github.com/blackbaud/skyux/commit/2d598005514657e7101b5e7b50ece10b11e47ef9))

## [8.7.1](https://github.com/blackbaud/skyux/compare/8.7.0...8.7.1) (2023-08-03)


### Bug Fixes

* **components/indicators:** fix content roles ([#1513](https://github.com/blackbaud/skyux/issues/1513)) ([feaa2de](https://github.com/blackbaud/skyux/commit/feaa2ded5bcbb3a51a38c4eee2478825ac585acc))
* **components/lookup:** set input box height to match other field types ([#1491](https://github.com/blackbaud/skyux/issues/1491)) ([f33e5a7](https://github.com/blackbaud/skyux/commit/f33e5a7f607241fbe822df7a5985c4246b2c139e))

## [9.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/v9.0.0-alpha.0...9.0.0-alpha.0) (2023-08-03)


### ⚠ BREAKING CHANGES

* support Angular 16 ([#1525](https://github.com/blackbaud/skyux/issues/1525))

### Features

* support Angular 16 ([#1525](https://github.com/blackbaud/skyux/issues/1525)) ([65c7caf](https://github.com/blackbaud/skyux/commit/65c7caf6f747265cf2d9b34b2387298682a485b5))


### Bug Fixes

* add support for `@skyux/dev-infra-private@9.0.0-alpha.0` ([#1537](https://github.com/blackbaud/skyux/issues/1537)) ([1e652ec](https://github.com/blackbaud/skyux/commit/1e652ec5bb53a98f7f7eab1253f0b35e63a94734))
* **components/indicators:** fix content roles ([#1513](https://github.com/blackbaud/skyux/issues/1513)) ([feaa2de](https://github.com/blackbaud/skyux/commit/feaa2ded5bcbb3a51a38c4eee2478825ac585acc))

## [9.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/v9.0.0-alpha.0...9.0.0-alpha.0) (2023-08-03)


### Bug Fixes

* add support for `@skyux/dev-infra-private@9.0.0-alpha.0` ([#1537](https://github.com/blackbaud/skyux/issues/1537)) ([1e652ec](https://github.com/blackbaud/skyux/commit/1e652ec5bb53a98f7f7eab1253f0b35e63a94734))

## [8.7.0](https://github.com/blackbaud/skyux/compare/8.6.0...8.7.0) (2023-07-27)


### Features

* **components/forms:** input box easy mode ([#1504](https://github.com/blackbaud/skyux/issues/1504)) ([ec5e109](https://github.com/blackbaud/skyux/commit/ec5e109e416111825dd13174397534373776d20b))


### Bug Fixes

* **components/pages:** page documentation fixes ([#1518](https://github.com/blackbaud/skyux/issues/1518)) ([64b8df0](https://github.com/blackbaud/skyux/commit/64b8df010da78ffc05b29b3b9601d70979ee5afd))
* **components/text-editor:** add icon to colorpicker ([#1509](https://github.com/blackbaud/skyux/issues/1509)) ([d6ba9a5](https://github.com/blackbaud/skyux/commit/d6ba9a5d7d7d66420f25e2f80f6dde5cdd82927b))

## [8.6.0](https://github.com/blackbaud/skyux/compare/8.5.0...8.6.0) (2023-07-26)


### Features

* **components/pages:** add page header sub-components ([#1512](https://github.com/blackbaud/skyux/issues/1512)) ([d358924](https://github.com/blackbaud/skyux/commit/d35892440f372ee0766e36fec8c182b87b71581f))


### Bug Fixes

* **components/colorpicker:** icon color accessibility account for alpha ([#1511](https://github.com/blackbaud/skyux/issues/1511)) ([ea1bc52](https://github.com/blackbaud/skyux/commit/ea1bc526fae7fe401f19712cd6a1c882983da213))
* **components/packages:** update `ng add` schematic to work on Windows machines ([#1514](https://github.com/blackbaud/skyux/issues/1514)) ([e16f475](https://github.com/blackbaud/skyux/commit/e16f4750d61ff2a603ef61a8f4160c8a042aa0ea))

## [8.5.0](https://github.com/blackbaud/skyux/compare/8.4.0...8.5.0) (2023-07-26)


### Features

* **components/modals:** add errors input to modal footer component ([#1484](https://github.com/blackbaud/skyux/issues/1484)) ([7535ba8](https://github.com/blackbaud/skyux/commit/7535ba876b01b201cb463b6a471863aa991f7ab1))
* **components/theme:** add spacing option to themes ([#1501](https://github.com/blackbaud/skyux/issues/1501)) ([28e0eed](https://github.com/blackbaud/skyux/commit/28e0eed5aa27c3ef74386c498045cd5ba9f6ffc6))


### Bug Fixes

* **components/lookup:** close observables during cleanup ([#1498](https://github.com/blackbaud/skyux/issues/1498)) ([60dd1d0](https://github.com/blackbaud/skyux/commit/60dd1d0110b8e06396a1d452c76ff1f1b31550f5))

## [8.4.0](https://github.com/blackbaud/skyux/compare/8.3.1...8.4.0) (2023-07-17)


### Features

* **components/pages:** add blocks, list, and tabs page layouts ([#1377](https://github.com/blackbaud/skyux/issues/1377)) ([f34fa27](https://github.com/blackbaud/skyux/commit/f34fa2708a22b8aa64b414600b040442e6d41925))


### Bug Fixes

* **components/ag-grid:** update code example import path ([#1489](https://github.com/blackbaud/skyux/issues/1489)) ([237709b](https://github.com/blackbaud/skyux/commit/237709b2b663760bea043f8c91e1ae860df97f4b))
* **sdk/eslint-config:** enable tsconfig 'strictNullChecks' to support 'prefer-nullish-coalescing' ESLint rule ([#1495](https://github.com/blackbaud/skyux/issues/1495)) ([16bad5c](https://github.com/blackbaud/skyux/commit/16bad5c2f6d30291dffaa194fa525530330f6bcf))


### Deprecations

* **components/forms:** deprecate source property for checkbox and radio button change outputs ([#1485](https://github.com/blackbaud/skyux/issues/1485)) ([cc5a83b](https://github.com/blackbaud/skyux/commit/cc5a83b0a3a7679af2518b962d3e3fc507dac6d6))

## [8.3.1](https://github.com/blackbaud/skyux/compare/8.3.0...8.3.1) (2023-06-28)


### Bug Fixes

* **components/datetime:** disabled date range picker now use correct colors ([#1483](https://github.com/blackbaud/skyux/issues/1483)) ([d04b78c](https://github.com/blackbaud/skyux/commit/d04b78c93475716b40019d449db0c3a5e18491fd))
* **components/inline-form:** updated descriptions of `action` and `reason` properties to be more descriptive ([#1477](https://github.com/blackbaud/skyux/issues/1477)) ([5d8d2d5](https://github.com/blackbaud/skyux/commit/5d8d2d5a26a7878b01cb2d2b488e7b8548602728))
* **components/lookup:** country field docs clarify that the `autocompleteAttribute` is for the HTML attribute and no longer list an internal input ([#1482](https://github.com/blackbaud/skyux/issues/1482)) ([aa8a98d](https://github.com/blackbaud/skyux/commit/aa8a98d63f3ed882befb06743af00613d9f0dc67))
* **components/lookup:** lookup modals do not show an unintended wait when a search with more than ten items is applied after the modal has been scrolled to the bottom ([#1471](https://github.com/blackbaud/skyux/issues/1471)) ([031aaac](https://github.com/blackbaud/skyux/commit/031aaac1c45dc7e6ec4691a62acacfd9d0f27d51))

## [8.3.0](https://github.com/blackbaud/skyux/compare/8.2.7...8.3.0) (2023-06-23)


### Features

* **components/modals:** add `isDirty` directive to modals ([#1421](https://github.com/blackbaud/skyux/issues/1421)) ([#1454](https://github.com/blackbaud/skyux/issues/1454)) ([d5f4979](https://github.com/blackbaud/skyux/commit/d5f497908eb4090e61672a57b7afe92c5d581539))
* **components/popovers:** popover test harness and sample tests ([#1390](https://github.com/blackbaud/skyux/issues/1390)) ([628ee98](https://github.com/blackbaud/skyux/commit/628ee987c6ba738219cb83f0686d581dafbce508))


### Bug Fixes

* **components/ag-grid:** update uneditable cell background color ([#1473](https://github.com/blackbaud/skyux/issues/1473)) ([a40d559](https://github.com/blackbaud/skyux/commit/a40d559aab62c403d2e3a243b2e7bf9ebecb62af))
* **components/forms:** input box borders are now properly applied when using Firefox ([#1472](https://github.com/blackbaud/skyux/issues/1472)) ([96c8ee9](https://github.com/blackbaud/skyux/commit/96c8ee947e78d26d32e4f9bcaa98fe668cb73237))
* **components/inline-form:** code example custom button action ([#1469](https://github.com/blackbaud/skyux/issues/1469)) ([56f28af](https://github.com/blackbaud/skyux/commit/56f28afb803300d01afcaeaeb4c3385a7e45520f))

## [8.2.7](https://github.com/blackbaud/skyux/compare/8.2.6...8.2.7) (2023-06-20)


### Bug Fixes

* call out that disabled inputs should not be used when using a reactive form ([#1460](https://github.com/blackbaud/skyux/issues/1460)) ([02c34c1](https://github.com/blackbaud/skyux/commit/02c34c1133b1d36a3456ae45d00b6884c76b7aaf))
* **components/angular-tree-component:** add overflow hidden ([#1465](https://github.com/blackbaud/skyux/issues/1465)) ([4950ff7](https://github.com/blackbaud/skyux/commit/4950ff7d0b091288d9903925e4a425332a8a5230))
* **components/config:** ignore existing URL params when encoding config params ([#1462](https://github.com/blackbaud/skyux/issues/1462)) ([9c5b9b8](https://github.com/blackbaud/skyux/commit/9c5b9b8536d8b752f340ad6dc71a54f8a2aa550d))

## [8.2.6](https://github.com/blackbaud/skyux/compare/8.2.5...8.2.6) (2023-06-09)


### Bug Fixes

* **components/lookup:** pass `wrapperClass` to selection modal ([#996](https://github.com/blackbaud/skyux/issues/996)) ([#1449](https://github.com/blackbaud/skyux/issues/1449)) ([dc5b068](https://github.com/blackbaud/skyux/commit/dc5b068ea5cacd85ec1e2e87acb9383b81925c7e))
* **components/tabs:** update sectioned form code example to use a large modal ([#1451](https://github.com/blackbaud/skyux/issues/1451)) ([7c10ba9](https://github.com/blackbaud/skyux/commit/7c10ba94179c040ec456d521aabc641101f3644b))

## [8.2.5](https://github.com/blackbaud/skyux/compare/8.2.4...8.2.5) (2023-06-05)


### Bug Fixes

* **components/config:** support query params with multiple values ([#1434](https://github.com/blackbaud/skyux/issues/1434)) ([ca169b2](https://github.com/blackbaud/skyux/commit/ca169b248fbf2893d97a7a84e19224f1141904d5))
* **sdk/eslint-config:** downgrade 'package-json' package to support CommonJS ([#1432](https://github.com/blackbaud/skyux/issues/1432)) ([f52579d](https://github.com/blackbaud/skyux/commit/f52579d760235895ed4cc0b763eabbdf8c6e0728))

## [8.2.4](https://github.com/blackbaud/skyux/compare/8.2.3...8.2.4) (2023-06-02)


### Bug Fixes

* **sdk/eslint-config:** import 'package-json' ECMAScript module to support usage within CommonJS ([#1426](https://github.com/blackbaud/skyux/issues/1426)) ([6282093](https://github.com/blackbaud/skyux/commit/6282093b86fce0461a46066de44efbaa21f51e6b))

## [8.2.3](https://github.com/blackbaud/skyux/compare/8.2.2...8.2.3) (2023-06-01)


### Bug Fixes

* **sdk/eslint-config:** move parser options to overrides ([#1419](https://github.com/blackbaud/skyux/issues/1419)) ([30706c2](https://github.com/blackbaud/skyux/commit/30706c26d8d2264f606d06efcf2f32292683d066))

## [8.2.2](https://github.com/blackbaud/skyux/compare/8.2.1...8.2.2) (2023-05-30)


### Bug Fixes

* **components/forms:** use correct class in input box error documentation ([#1407](https://github.com/blackbaud/skyux/issues/1407)) ([973353c](https://github.com/blackbaud/skyux/commit/973353c8f55ba7815ba96f30c7b2f04f7e064caa))
* **sdk/eslint-config:** require `@angular-eslint/schematics` and relax peer dependency requirements ([#1409](https://github.com/blackbaud/skyux/issues/1409)) ([83219c1](https://github.com/blackbaud/skyux/commit/83219c1593c8e289ef21e575dc1c5d858800645c))

## [8.2.1](https://github.com/blackbaud/skyux/compare/8.2.0...8.2.1) (2023-05-25)


### Bug Fixes

* **components/forms:** autofill styles are applied correctly to input boxes ([#1349](https://github.com/blackbaud/skyux/issues/1349)) ([a0b5a28](https://github.com/blackbaud/skyux/commit/a0b5a284ba062568969b5e93e70fa39ed351c778))
* **components/forms:** disabled styles are properly applied to indeterminate checkboxes ([#1400](https://github.com/blackbaud/skyux/issues/1400)) ([f927cff](https://github.com/blackbaud/skyux/commit/f927cfffa313e076edebe67f2a85fef5f67c353c))
* **components/forms:** make help inline clickable in input box HTML select ([#1396](https://github.com/blackbaud/skyux/issues/1396)) ([deee18e](https://github.com/blackbaud/skyux/commit/deee18ed9e864f0f3e60b0c43605febef8aa3e73))

## [7.22.0](https://github.com/blackbaud/skyux/compare/7.21.4...7.22.0) (2023-05-16)


### Features

* **components/popovers:** dropdown test harness ([#1347](https://github.com/blackbaud/skyux/issues/1347)) ([3050f0d](https://github.com/blackbaud/skyux/commit/3050f0d9492e4aa456b0d22d857e43342181820d))

## [8.2.0](https://github.com/blackbaud/skyux/compare/8.1.0...8.2.0) (2023-05-22)


### Features

* add `@skyux-sdk/eslint-config` library ([#1387](https://github.com/blackbaud/skyux/issues/1387)) ([c7f0af0](https://github.com/blackbaud/skyux/commit/c7f0af0f5369207e03f017eedec979de54609757))
* **components/config:** exclude specified params from link URLs ([#1378](https://github.com/blackbaud/skyux/issues/1378)) ([4412df9](https://github.com/blackbaud/skyux/commit/4412df9c80b200f868070bb8ca6c15b1b8ad2d81))
* **components/forms:** update input box docs  and code example ([#1386](https://github.com/blackbaud/skyux/issues/1386)) ([ee65838](https://github.com/blackbaud/skyux/commit/ee6583894c2ccfe934cad3990fc40757407b299d))

## [8.1.0](https://github.com/blackbaud/skyux/compare/8.0.3...8.1.0) (2023-05-18)


### Features

* **components/popovers:** dropdown test harness ([#1347](https://github.com/blackbaud/skyux/issues/1347)) ([#1376](https://github.com/blackbaud/skyux/issues/1376)) ([091e90f](https://github.com/blackbaud/skyux/commit/091e90f2c7c6c2e038cf898295a0ce1a52c9620d))


### Bug Fixes

* **components/datetime:** date range pickers properly render when used in an inline filter item ([#1350](https://github.com/blackbaud/skyux/issues/1350)) ([cce7cee](https://github.com/blackbaud/skyux/commit/cce7cee7a879289a28678d3ecc83909d1eb1dd02))
* restore form group background color ([#1379](https://github.com/blackbaud/skyux/issues/1379)) ([8abda36](https://github.com/blackbaud/skyux/commit/8abda3611f6fd2f6ae2b85bb386faaad8376a700))

## [8.0.3](https://github.com/blackbaud/skyux/compare/8.0.2...8.0.3) (2023-05-15)


### Bug Fixes

* **components/forms:** revert fix for focus flash when checkbox and radio buttons are clicked inside of a modal ([#1367](https://github.com/blackbaud/skyux/issues/1367)) ([#1368](https://github.com/blackbaud/skyux/issues/1368)) ([78a1e5c](https://github.com/blackbaud/skyux/commit/78a1e5cd8b70b35efd72d6d6d3a68ec684a5d1c8))

## [7.21.4](https://github.com/blackbaud/skyux/compare/7.21.3...7.21.4) (2023-05-15)


### Bug Fixes

* **components/forms:** revert fix for focus flash when checkbox and radio buttons are clicked inside of a modal ([#1367](https://github.com/blackbaud/skyux/issues/1367)) ([3cef73f](https://github.com/blackbaud/skyux/commit/3cef73f447ba9f2966e8cf2e2389794db1721432))

## [8.0.2](https://github.com/blackbaud/skyux/compare/8.0.1...8.0.2) (2023-05-12)


### Bug Fixes

* **components/packages:** `update-polyfill` schematic properly handles Windows line endings ([#1364](https://github.com/blackbaud/skyux/issues/1364)) ([449c5bb](https://github.com/blackbaud/skyux/commit/449c5bb54299d4d7ed64bb28d635ace814493996))

## [8.0.1](https://github.com/blackbaud/skyux/compare/8.0.0...8.0.1) (2023-05-11)


### Bug Fixes

* remove `@skyux/docs-tools` from packages update group ([#1357](https://github.com/blackbaud/skyux/issues/1357)) ([9c5003d](https://github.com/blackbaud/skyux/commit/9c5003dd45843342479fc8776529eaec9b410f38))
* update documentation tools with skyux-dev-infra 8.0.0-beta.2 ([#1362](https://github.com/blackbaud/skyux/issues/1362)) ([3f6eaf2](https://github.com/blackbaud/skyux/commit/3f6eaf26c5379dfa807b0a66ebf82bfa34437b2e))

## [8.0.0](https://github.com/blackbaud/skyux/compare/8.0.0-beta.4...8.0.0) (2023-05-09)


### ⚠ BREAKING CHANGES

* drop support for Angular 14 ([#984](https://github.com/blackbaud/skyux/issues/984))
* **components/autonumeric:** The `@skyux/autonumeric` peer dependency has been updated to `4.8.1`. Version `4.8.0` of `autonumeric` introduced the `negativePositiveSignBehavior` option and this option defaults to `false`. However, the behavior this option enables was previously on by default. To maintain this behavior,  enable this option on the `skyAutonumeric` instance. For more information, see the [`autonumeric` library's CHANGELOG](https://github.com/autoNumeric/autoNumeric/blob/next/CHANGELOG.md]).
* **components/config:** In previous major versions, query string config parameter values were not decoded when retrieving them via `SkyAppRuntimeConfigParams`. Any code that decoded these values after retrieving them should be removed.
* **components/datetime:** The timepicker component's `timeFormat` input has been converted from a `string` input type to a `SkyTimepickerTimeFormatType` `string` union. This might cause problems if you are setting the `timeFormat` input to a type of `string` in your consuming comopnent's class.
* **components/forms:** The typings for the single file attachment component's `SkyFileAttachmentChange` previously incorrectly listed that the `file` property would never be `undefined`. The underlying functionality has always returned `undefined` when a file is removed. Any code that did not account for the possiblility of `undefined` will need updated to account for this possiblity.
* **components/layout:** Components that expect text expand repeater to have a top margin will need to be updated to compensate for the removed margin.
* **components/lists:** The repeater component's `expandMode` input was set to allow values of type of `string` but it really only supported a handful of known `string` values represented by the `SkyRepeaterExpandModeType` `string` union. This ability to specify a `string` value has been removed. This might cause problems if you are setting the `expandMode` input to a type of `string` in your consuming component's class.
* **components/packages:** A project name must be provided when a workspace has more than one project.
* **components/packages:** migrate to `@skyux/packages/polyfills` in project configuration ([#1033](https://github.com/blackbaud/skyux/issues/1033))
* **components/popovers:** The dropdown component's `buttonType` input has been converted from a `string` input type to a `SkyDropdownButtonType` `string` union. It no longer supports specifying an icon to be displayed as the button content. This might cause problems if you are setting the `buttonType` input to a type of `string` in your consuming component's class.
* **components/tabs:** The tabset nav button component's `buttonType` input was set to allow values of type of `string` but it really only supported a handful of known `string` values represented by the `SkyTabsetNavButtonType` `string` union. This ability to specify a `string` value has been removed. This might cause problems if you are setting the `buttonType` input to a type of `string` in your consuming component's class.
* **components/theme:** remove unused z-index SCSS vars ([#1029](https://github.com/blackbaud/skyux/issues/1029))

### Features

* add support for Angular 15 ([#984](https://github.com/blackbaud/skyux/issues/984)) ([4cef2d0](https://github.com/blackbaud/skyux/commit/4cef2d07aa52a178f78ac5faacf483f4f7a94df8))
* update ng2-dragula to 4.0.0 ([#1084](https://github.com/blackbaud/skyux/issues/1084)) ([a89c8a6](https://github.com/blackbaud/skyux/commit/a89c8a6a250601e5e74fa15e4f96bbddbda920a1))
* **components/autonumeric:** update `autonumeric` peer dependency to `4.8.1` ([#1348](https://github.com/blackbaud/skyux/issues/1348)) ([61da566](https://github.com/blackbaud/skyux/commit/61da566e0d09ae620dcfb66b8c1c132b4c350511))
* **components/config:** decode query string config params ([#1028](https://github.com/blackbaud/skyux/issues/1028)) ([e893554](https://github.com/blackbaud/skyux/commit/e89355465446a3f70761f30dd97835f6658e19ac))
* **components/core:** only log warnings once per application instance ([#1043](https://github.com/blackbaud/skyux/issues/1043)) ([b120d90](https://github.com/blackbaud/skyux/commit/b120d90ec7236fbf46769e6588a44ed258a93d40))
* **components/core:** update dock component to fit within viewport ([#1022](https://github.com/blackbaud/skyux/issues/1022)) ([0e04a62](https://github.com/blackbaud/skyux/commit/0e04a62a5dea375dc1e1846c317bf84445fa44ba))
* **components/datetime:** update `timeFormat` type from string to string union ([#1077](https://github.com/blackbaud/skyux/issues/1077)) ([a4ac3c4](https://github.com/blackbaud/skyux/commit/a4ac3c45d1affa4ac4c76981856266f610927761))
* **components/forms:** single file attachment change event type now correctly denotes that it may be undefined ([#1223](https://github.com/blackbaud/skyux/issues/1223)) ([4693530](https://github.com/blackbaud/skyux/commit/469353038c773e308675b4d9156254fdebfeb2a9))
* **components/forms:** remove bottom margin from selection box grid ([#1141](https://github.com/blackbaud/skyux/issues/1141)) ([75e91cc](https://github.com/blackbaud/skyux/commit/75e91cc89f8241bb5ddf8e13abf7e5bbaa395a55))
* **components/forms:** update selected state background colors ([#1126](https://github.com/blackbaud/skyux/issues/1126)) ([8c820dd](https://github.com/blackbaud/skyux/commit/8c820dd58905ce533743b4eb790c891897d00a55))
* **components/indicators:** announce wait component state changes to screen readers ([#968](https://github.com/blackbaud/skyux/issues/968)) ([a29983d](https://github.com/blackbaud/skyux/commit/a29983d36b759a86046d06401e8f25b555435743))
* **components/indicators:** use alternate Font Awesome icon for default theme when available ([#1244](https://github.com/blackbaud/skyux/issues/1244)) ([ec8e9ae](https://github.com/blackbaud/skyux/commit/ec8e9ae7d7171ecc1df434d8e38c6b5ad5de48d8))
* **components/indicators:** deprecate use of label without `descriptionType` ([#1186](https://github.com/blackbaud/skyux/issues/1186)) ([3f0c3da](https://github.com/blackbaud/skyux/commit/3f0c3da4ad73232d6865bd87e682451148d7f25c))
* **components/layout:** update back-to-top styles ([#1202](https://github.com/blackbaud/skyux/issues/1202)) ([c77e2d8](https://github.com/blackbaud/skyux/commit/c77e2d89fb0436186265486e1d799e3adeeac5bc))
* **components/layout:** remove margin from action button container ([#1152](https://github.com/blackbaud/skyux/issues/1152)) ([e0396d1](https://github.com/blackbaud/skyux/commit/e0396d1f4cfa5669cfb81a30e0d39ff913365d70))
* **components/layout:** remove top margin from text expand repeater ([#1110](https://github.com/blackbaud/skyux/issues/1110)) ([abc27bc](https://github.com/blackbaud/skyux/commit/abc27bccd3b63a5ee9c2c7930089857142a3079d))
* **components/lists:** update the `SkyRepeaterComponent` `expandMode` input to no longer support `string` values ([#1076](https://github.com/blackbaud/skyux/issues/1076)) ([b4219c4](https://github.com/blackbaud/skyux/commit/b4219c4bf6c8b5ce35f0178e916d924739bdfa1f))
* **components/packages:** add schematic to set `resolveJsonModule` to `true` ([#1125](https://github.com/blackbaud/skyux/issues/1125)) ([e4b00eb](https://github.com/blackbaud/skyux/commit/e4b00eb08677f9e626ce62b50bd52974b56c1725))
* **components/packages:** make `--project` a required parameter for `ng add` schematics ([#1073](https://github.com/blackbaud/skyux/issues/1073)) ([c24d41f](https://github.com/blackbaud/skyux/commit/c24d41fca28ab6322b33c9e9c3b41c56e72bfefa))
* **components/packages:** migrate to `@skyux/packages/polyfills` in project configuration ([#1033](https://github.com/blackbaud/skyux/issues/1033)) ([5c200e4](https://github.com/blackbaud/skyux/commit/5c200e45a64eb4c1071b9634835339712b578e16))
* **components/pages:** update action hub to match current design ([#1169](https://github.com/blackbaud/skyux/issues/1169)) ([4357639](https://github.com/blackbaud/skyux/commit/4357639be5203bacaf02a6c87868a24a3dfe40d1))
* **components/popovers:** remove string as valid input on dropdown buttonType ([#1155](https://github.com/blackbaud/skyux/issues/1155)) ([da88367](https://github.com/blackbaud/skyux/commit/da88367d4da01cc16fc71fa1e91da5d5eaae5670))
* **components/tabs:** address incorrect tab spacing in modals ([#1201](https://github.com/blackbaud/skyux/issues/1201)) ([e93060b](https://github.com/blackbaud/skyux/commit/e93060b730f5fd8b4b60b2faa7fc1a224b13c146))
* **components/tabs:** add `messageStream` and `tabsVisibleChanged` to sectioned form and deprecate public methods ([#1075](https://github.com/blackbaud/skyux/issues/1075)) ([fc57440](https://github.com/blackbaud/skyux/commit/fc5744035a1d3ec6159477bc7d9276cc509f4197))
* **components/tabs:** update the `SkyTabsetNavButtonComponent` `buttonType` input to no longer support `string` values ([#1074](https://github.com/blackbaud/skyux/issues/1074)) ([865acd0](https://github.com/blackbaud/skyux/commit/865acd0041633695645a2ec6d5de978be28d37ec))
* **components/text-editor:** add support for `dompurify@3.0.1` ([#1153](https://github.com/blackbaud/skyux/issues/1153)) ([5d2c481](https://github.com/blackbaud/skyux/commit/5d2c48123b9070f7d7d08775771a73389b21e633))
* **components/theme:** remove unused z-index SCSS vars ([#1029](https://github.com/blackbaud/skyux/issues/1029)) ([e4e282d](https://github.com/blackbaud/skyux/commit/e4e282df306624ebb09d042c781b8e7a7dfffd59))
* **sdk/prettier-schematics:** add prettier dependencies to `ng update` ([#1157](https://github.com/blackbaud/skyux/issues/1157)) ([e005b33](https://github.com/blackbaud/skyux/commit/e005b33dc19bc1ea9d5d29c8907e7b6a45b554aa))


### Bug Fixes

* replace internal instances of deprecated `sky-section-heading` and `sky-headline` classes ([#1302](https://github.com/blackbaud/skyux/issues/1302)) ([e77da48](https://github.com/blackbaud/skyux/commit/e77da48c56c87e98a74e0c4b3da0e783b2e24c7c))
* update `sky-emphasized` style class to `sky-font-emphasized` ([#1185](https://github.com/blackbaud/skyux/issues/1185)) ([0faf4f8](https://github.com/blackbaud/skyux/commit/0faf4f8fe7ce12ba13c31f4f7d9f627164e0618a))
* add `@types/dragula` to dependencies of packages that use ng2-dragula ([#1121](https://github.com/blackbaud/skyux/issues/1121)) ([c94669b](https://github.com/blackbaud/skyux/commit/c94669b619221fd9eaaa818a171e86becaf8579e))
* **components/ag-grid:** update data grid styles ([#1177](https://github.com/blackbaud/skyux/issues/1177)) ([fda425d](https://github.com/blackbaud/skyux/commit/fda425d52143c2fdf3a39279006b242b0a5db217))
* **components/core:** apply default options for numeric service ([#1151](https://github.com/blackbaud/skyux/issues/1151)) ([7990727](https://github.com/blackbaud/skyux/commit/7990727234d71da42fe504fdb887d2caca877c13))
* **components/core:** only log warnings once per browser session ([#1059](https://github.com/blackbaud/skyux/issues/1059)) ([4dc1eac](https://github.com/blackbaud/skyux/commit/4dc1eac7457592f74f84c0b10c4a5e9eef3e3245))
* **components/data-manager:** view selector shows active view on initialization ([#1173](https://github.com/blackbaud/skyux/issues/1173)) ([76e5a4e](https://github.com/blackbaud/skyux/commit/76e5a4e6a8fc2eaebc4b59f1093cfc86e90072c1))
* **components/forms:** set search background transparent when not focused ([#1156](https://github.com/blackbaud/skyux/issues/1156)) ([5c7f9e1](https://github.com/blackbaud/skyux/commit/5c7f9e14b329e7745f9aab0ca754739318bdc742))
* **components/indicators:** fix disabled token color, remove new color ([#1142](https://github.com/blackbaud/skyux/issues/1142)) ([a9c0a95](https://github.com/blackbaud/skyux/commit/a9c0a95157a943e6f644558fb7775e10604f3f2f))
* **components/indicators:** adopt `@skyux/icons@5.3.1` ([#1133](https://github.com/blackbaud/skyux/issues/1133)) ([5937000](https://github.com/blackbaud/skyux/commit/5937000d1b2fcd2ad15030062b2345ce90918ea6))
* **components/layout:** remove extra toolbar space in modern ([#1148](https://github.com/blackbaud/skyux/issues/1148)) ([c4d7734](https://github.com/blackbaud/skyux/commit/c4d77348264855bb82f81d04ad00f8f12a49774d))
* **components/lists:** update repeater item chevron accessibility ([#1245](https://github.com/blackbaud/skyux/issues/1245)) ([50f0a87](https://github.com/blackbaud/skyux/commit/50f0a871c9b436202e3425ac9aa37ad041cae181))
* **components/modals:** apply correct spacing to link buttons in modal footers ([#1273](https://github.com/blackbaud/skyux/issues/1273)) ([e6d9cc8](https://github.com/blackbaud/skyux/commit/e6d9cc80288e56946473e58cb169f1749a2801ca))
* **components/modals:** modal headers now use h2 elements to better follow accessibility standards ([#969](https://github.com/blackbaud/skyux/issues/969)) ([4365d1a](https://github.com/blackbaud/skyux/commit/4365d1a16fcd3ba4377ed08c983052b6756ba3a7))
* **components/packages:** update polyfills files for library projects ([#1159](https://github.com/blackbaud/skyux/issues/1159)) ([9e4b7fc](https://github.com/blackbaud/skyux/commit/9e4b7fcb1ef6a9f03510f41f7e74c869538f49f2))
* **components/packages:** remove polyfills from `src/test.ts` ([#1149](https://github.com/blackbaud/skyux/issues/1149)) ([1381258](https://github.com/blackbaud/skyux/commit/1381258e65401640721860acb52e4b53ca7fa19d))
* **components/packages:** add content to polyfills.ts ([#1065](https://github.com/blackbaud/skyux/issues/1065)) ([a340051](https://github.com/blackbaud/skyux/commit/a340051e3afcd5dbb4da65eb83c57b47b1cc8bd6))
* **components/packages:** use named export for 'update-polyfill' schematic ([#1057](https://github.com/blackbaud/skyux/issues/1057)) ([bc554d6](https://github.com/blackbaud/skyux/commit/
bc554d6208329509857f290e198402e6de46fd2a))
* **components/packages:** fix `update-polyfill` schematic factory path ([#1054](https://github.com/blackbaud/skyux/issues/1054)) ([02faab3](https://github.com/blackbaud/skyux/commit/02faab3fe75532f72ca94ce1282cf38f54d2049d))
* **components/packages:** add package.json to exports ([#1052](https://github.com/blackbaud/skyux/issues/1052)) ([0c40b65](https://github.com/blackbaud/skyux/commit/0c40b655cc3b21acd7d8329b0ae709f44d1c39af))
* **components/packages:** remove v7 update schematics ([#1025](https://github.com/blackbaud/skyux/issues/1025)) ([890fa75](https://github.com/blackbaud/skyux/commit/890fa75268f2604de00598551a7fb37c855e5b6c))
* **components/packages:** include `ng add` template files in public exports ([#1015](https://github.com/blackbaud/skyux/issues/1015)) ([b087324](https://github.com/blackbaud/skyux/commit/b087324015e58463f56bc9a94482bf11d287a5ec))
* **components/popovers:** dropdown items disabled state can now be toggled dynamically ([#1308](https://github.com/blackbaud/skyux/issues/1308)) ([7690dc8](https://github.com/blackbaud/skyux/commit/7690dc854aec31698d4543caaec41c0c47a9d885))
* **components/text-editor:** content is only pasted once into the text editor ([#997](https://github.com/blackbaud/skyux/issues/997)) ([dd99d3c](https://github.com/blackbaud/skyux/commit/dd99d3cfbc08d2707210f264071ee1e2b13e3788))

### Deprecations

* **components/indicators:** deprecate use of alert without descriptionType ([#1212](https://github.com/blackbaud/skyux/issues/1212)) ([9807f94](https://github.com/blackbaud/skyux/commit/9807f94d0179e50df7d464fe8bfed524b4e93ef1))

## [8.0.0-beta.4](https://github.com/blackbaud/skyux/compare/8.0.0-beta.3...8.0.0-beta.4) (2023-05-05)


### ⚠ BREAKING CHANGES

* **components/autonumeric:** The `@skyux/autonumeric` peer dependency has been updated to `4.8.1`. Version `4.8.0` of `autonumeric` introduced the `negativePositiveSignBehavior` option and this option defaults to `false`. However, the behavior this option enables was previously on by default. To maintain this behavior,  enable this option on the `skyAutonumeric` instance. For more information, see the [`autonumeric` library's CHANGELOG](https://github.com/autoNumeric/autoNumeric/blob/next/CHANGELOG.md]).

### Features

* **components/autonumeric:** update `autonumeric` peer dependency to `4.8.1` ([#1348](https://github.com/blackbaud/skyux/issues/1348)) ([61da566](https://github.com/blackbaud/skyux/commit/61da566e0d09ae620dcfb66b8c1c132b4c350511))


### Bug Fixes

* **components/indicators:** remove white ring around focused alert or toast close buttons ([#1335](https://github.com/blackbaud/skyux/issues/1335)) ([#1343](https://github.com/blackbaud/skyux/issues/1343)) ([a360c57](https://github.com/blackbaud/skyux/commit/a360c5713ff32bd3c124f109cbd5eb4d41ce2ab5))
* **components/lookup:** lookup search results will not show up after the lookup field has lost focus ([#1337](https://github.com/blackbaud/skyux/issues/1337)) ([#1351](https://github.com/blackbaud/skyux/issues/1351)) ([5b34c8d](https://github.com/blackbaud/skyux/commit/5b34c8d44347cd1723373afc147eb1646f41f376))

## [7.21.3](https://github.com/blackbaud/skyux/compare/7.21.2...7.21.3) (2023-05-05)


### Bug Fixes

* **components/indicators:** remove white ring around focused alert or toast close buttons ([#1335](https://github.com/blackbaud/skyux/issues/1335)) ([f28fa22](https://github.com/blackbaud/skyux/commit/f28fa22f1f985b8dd88dd72e00a6f70cde9632c3))
* **components/lookup:** lookup search results will not show up after the lookup field has lost focus ([#1337](https://github.com/blackbaud/skyux/issues/1337)) ([371043c](https://github.com/blackbaud/skyux/commit/371043cbfe9a983de28725a447f0e78cfc17aa9e))

## [8.0.0-beta.3](https://github.com/blackbaud/skyux/compare/8.0.0-beta.2...8.0.0-beta.3) (2023-04-26)


### Bug Fixes

* **components/avatar:** max avatar file size default is now correctly documented ([#1329](https://github.com/blackbaud/skyux/issues/1329)) ([#1330](https://github.com/blackbaud/skyux/issues/1330)) ([4e47605](https://github.com/blackbaud/skyux/commit/4e47605c748380806010b70022a9d87b99d90c9e))
* **components/forms:** descenders are not cut off inside an input box when zoomed in ([#1325](https://github.com/blackbaud/skyux/issues/1325)) ([#1331](https://github.com/blackbaud/skyux/issues/1331)) ([4f66793](https://github.com/blackbaud/skyux/commit/4f66793e1f280136f6a3dbcaaa416628025cd340))
* **components/forms:** fix focus flash when checkbox and radio buttons are clicked inside of a modal ([#1326](https://github.com/blackbaud/skyux/issues/1326)) ([#1327](https://github.com/blackbaud/skyux/issues/1327)) ([1783041](https://github.com/blackbaud/skyux/commit/1783041298da93b8748225c7498f24816855589a))
* toolbars have correct borders when paced beside another toolbar or beside an AG Grid instance ([#1324](https://github.com/blackbaud/skyux/issues/1324)) ([#1333](https://github.com/blackbaud/skyux/issues/1333)) ([d69b566](https://github.com/blackbaud/skyux/commit/d69b566660e51ca6ca702b5dce327c70f15dd0f5))

## [7.21.2](https://github.com/blackbaud/skyux/compare/7.21.1...7.21.2) (2023-04-26)


### Bug Fixes

* **components/ag-grid:** missing icons ([#1320](https://github.com/blackbaud/skyux/issues/1320)) ([263d56e](https://github.com/blackbaud/skyux/commit/263d56e1a3554c312eeffc71b3823444ba22e5c0))
* **components/avatar:** max avatar file size default is now correctly documented ([#1329](https://github.com/blackbaud/skyux/issues/1329)) ([f438989](https://github.com/blackbaud/skyux/commit/f4389896fde1f518c1d7a179439ae54c87f8bc29))
* **components/forms:** descenders are not cut off inside an input box when zoomed in ([#1325](https://github.com/blackbaud/skyux/issues/1325)) ([bb3f4d3](https://github.com/blackbaud/skyux/commit/bb3f4d34cbaa28f21a52dce6b1044b99451992bc))
* **components/forms:** fix focus flash when checkbox and radio buttons are clicked inside of a modal ([#1326](https://github.com/blackbaud/skyux/issues/1326)) ([22bdb49](https://github.com/blackbaud/skyux/commit/22bdb4913a7e068f4e45856f532133a4a0ce8633))
* toolbars have correct borders when paced beside another toolbar or beside an AG Grid instance ([#1324](https://github.com/blackbaud/skyux/issues/1324)) ([9f4fc35](https://github.com/blackbaud/skyux/commit/9f4fc35c1a2515848abadae93a082508c5e84d09))

## [8.0.0-beta.2](https://github.com/blackbaud/skyux/compare/8.0.0-beta.1...8.0.0-beta.2) (2023-04-24)


### Bug Fixes

* **components/indicators:** use correct alert and toast close icon size ([#1313](https://github.com/blackbaud/skyux/issues/1313)) ([#1314](https://github.com/blackbaud/skyux/issues/1314)) ([f881567](https://github.com/blackbaud/skyux/commit/f881567b2da9aafb773b42bc0c45a929f3205a3a))
* **components/phone-field:** the phone field component prioritizes the default country when switching countries via dial code ([#1309](https://github.com/blackbaud/skyux/issues/1309)) ([#1311](https://github.com/blackbaud/skyux/issues/1311)) ([269407a](https://github.com/blackbaud/skyux/commit/269407a47c1d60a08c0b002090fed9af9a9840e8))
* **components/popovers:** dropdown items disabled state can now be toggled dynamically ([#1308](https://github.com/blackbaud/skyux/issues/1308)) ([7690dc8](https://github.com/blackbaud/skyux/commit/7690dc854aec31698d4543caaec41c0c47a9d885))
* **components/toast:** toast components default to an `Info` type if no type is provided ([#1316](https://github.com/blackbaud/skyux/issues/1316)) ([#1317](https://github.com/blackbaud/skyux/issues/1317)) ([0ecfa23](https://github.com/blackbaud/skyux/commit/0ecfa232320a55ac753406328ef654872b9a3876))

## [7.21.1](https://github.com/blackbaud/skyux/compare/7.21.0...7.21.1) (2023-04-24)


### Bug Fixes

* **components/indicators:** use correct alert and toast close icon size ([#1313](https://github.com/blackbaud/skyux/issues/1313)) ([ac99364](https://github.com/blackbaud/skyux/commit/ac9936413d6bc3e52d31e0257eccda9051948a0b))
* **components/phone-field:** the phone field component prioritizes the default country when switching countries via dial code ([#1309](https://github.com/blackbaud/skyux/issues/1309)) ([319e864](https://github.com/blackbaud/skyux/commit/319e864f806f40ea79e033a74346cb7e0c4f4d47))
* **components/toast:** toast components default to an `Info` type if no type is provided ([#1316](https://github.com/blackbaud/skyux/issues/1316)) ([b1187bc](https://github.com/blackbaud/skyux/commit/b1187bca359c21e1e7e517e991dd1689c8840a5e))

## [8.0.0-beta.1](https://github.com/blackbaud/skyux/compare/8.0.0-beta.0...8.0.0-beta.1) (2023-04-20)


### Features

* **components/indicators:** add keyboard support to chevron component ([#1298](https://github.com/blackbaud/skyux/issues/1298)) ([#1299](https://github.com/blackbaud/skyux/issues/1299)) ([1f783b2](https://github.com/blackbaud/skyux/commit/1f783b298ad3a63d8b6e808ec5d379c2a55ca0a0))
* **components/layout:** box test harness ([#1300](https://github.com/blackbaud/skyux/issues/1300)) ([#1303](https://github.com/blackbaud/skyux/issues/1303)) ([80aec78](https://github.com/blackbaud/skyux/commit/80aec78d1ed1e8ec798057f5d343e43ecc68854c))


### Bug Fixes

* **components/forms:** checkboxes only emit from the `valueChanges` reacive form observable once when the value changes and do not mark the form as dirty on programmatic changes ([#1292](https://github.com/blackbaud/skyux/issues/1292)) ([#1294](https://github.com/blackbaud/skyux/issues/1294)) ([3c68e8c](https://github.com/blackbaud/skyux/commit/3c68e8c349dfbbf903821ac5a486ae38e409ef5d))
* **components/forms:** file attachment component does not place invalid `aria-required` attribute on the label ([#1301](https://github.com/blackbaud/skyux/issues/1301)) ([#1304](https://github.com/blackbaud/skyux/issues/1304)) ([cf5cf38](https://github.com/blackbaud/skyux/commit/cf5cf38eaee8d0cd45410aa284f19425c9698a06))
* **components/lists:** update inline form code examples to align with design guidelines ([#1297](https://github.com/blackbaud/skyux/issues/1297)) ([#1305](https://github.com/blackbaud/skyux/issues/1305)) ([df599fc](https://github.com/blackbaud/skyux/commit/df599fcb3c8837e0573e7b4957e9cf16eae6bfe3))
* replace internal instances of deprecated `sky-section-heading` and `sky-headline` classes ([#1302](https://github.com/blackbaud/skyux/issues/1302)) ([e77da48](https://github.com/blackbaud/skyux/commit/e77da48c56c87e98a74e0c4b3da0e783b2e24c7c))

## [7.21.0](https://github.com/blackbaud/skyux/compare/7.20.0...7.21.0) (2023-04-20)


### Features

* **components/indicators:** add keyboard support to chevron component ([#1298](https://github.com/blackbaud/skyux/issues/1298)) ([72bd4bd](https://github.com/blackbaud/skyux/commit/72bd4bd4c8d4f577c0c3ff443f96ed8282be001d))
* **components/layout:** box test harness ([#1300](https://github.com/blackbaud/skyux/issues/1300)) ([1efcb19](https://github.com/blackbaud/skyux/commit/1efcb1996b40f0efcfe2c17f03a95ba005a8d7be))


### Bug Fixes

* **components/forms:** checkboxes only emit from the `valueChanges` reacive form observable once when the value changes and do not mark the form as dirty on programmatic changes ([#1292](https://github.com/blackbaud/skyux/issues/1292)) ([30fff44](https://github.com/blackbaud/skyux/commit/30fff44ea6bd73313ea7830dca1a50bd58e3a8cf))
* **components/forms:** file attachment component does not place invalid `aria-required` attribute on the label ([#1301](https://github.com/blackbaud/skyux/issues/1301)) ([6f43fc0](https://github.com/blackbaud/skyux/commit/6f43fc08d32501a6f69b52a39cd1b85aa253d443))
* **components/lists:** update inline form code examples to align with design guidelines ([#1297](https://github.com/blackbaud/skyux/issues/1297)) ([0804c98](https://github.com/blackbaud/skyux/commit/0804c986bfe0c7f71bc460e86ac6896ccde9f94c))

## [8.0.0-beta.0](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.21...8.0.0-beta.0) (2023-04-19)


### Features

* **components/lists:** add click method to repeater item test harness ([#1279](https://github.com/blackbaud/skyux/issues/1279)) ([#1280](https://github.com/blackbaud/skyux/issues/1280)) ([ddabcd0](https://github.com/blackbaud/skyux/commit/ddabcd063b2942e7701e819fe3f50ed6cedb2112))


### Bug Fixes

* **components/ag-grid:** change tab navigation into grid ([#1276](https://github.com/blackbaud/skyux/issues/1276)) ([#1284](https://github.com/blackbaud/skyux/issues/1284)) ([58d976d](https://github.com/blackbaud/skyux/commit/58d976dc9e024e94003de0e48b4b3da4944eeee6))
* **components/tabs:** vertical tab animation states reset correctly when transitioning between responsive states ([#1282](https://github.com/blackbaud/skyux/issues/1282)) ([#1289](https://github.com/blackbaud/skyux/issues/1289)) ([fe9ab96](https://github.com/blackbaud/skyux/commit/fe9ab967f800126ac4b7c953245f8de1c9cff707))

## [7.20.0](https://github.com/blackbaud/skyux/compare/7.19.0...7.20.0) (2023-04-19)


### Features

* **components/lists:** add click method to repeater item test harness ([#1279](https://github.com/blackbaud/skyux/issues/1279)) ([3ba3dba](https://github.com/blackbaud/skyux/commit/3ba3dbaccfa2edf2b4a4b725ed16d7b3bcedc982))


### Bug Fixes

* **components/ag-grid:** change tab navigation into grid ([#1276](https://github.com/blackbaud/skyux/issues/1276)) ([11cd85c](https://github.com/blackbaud/skyux/commit/11cd85c1a1ceba25b09ab654d5d48080cdcfd6f3))
* **components/tabs:** vertical tab animation states reset correctly when transitioning between responsive states ([#1282](https://github.com/blackbaud/skyux/issues/1282)) ([379ee60](https://github.com/blackbaud/skyux/commit/379ee60446dcca2b70f0e46b42a7c2cbc909b35e))

## [8.0.0-alpha.21](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.20...8.0.0-alpha.21) (2023-04-18)


### Features

* **components/indicators:** announce wait component state changes to screen readers ([#968](https://github.com/blackbaud/skyux/issues/968)) ([a29983d](https://github.com/blackbaud/skyux/commit/a29983d36b759a86046d06401e8f25b555435743))
* **components/lists:** add inline form repeater code example and improved other examples ([#1261](https://github.com/blackbaud/skyux/issues/1261)) ([#1268](https://github.com/blackbaud/skyux/issues/1268)) ([16a5707](https://github.com/blackbaud/skyux/commit/16a57071984317ae8b40828238a6c93b29cbc68f))
* **components/modals:** modal test harness ([#1265](https://github.com/blackbaud/skyux/issues/1265)) ([#1270](https://github.com/blackbaud/skyux/issues/1270)) ([b41497b](https://github.com/blackbaud/skyux/commit/b41497b6d284dd9eecf20951bec6161ec4d1cd04))


### Bug Fixes

* **components/lookup:** revert autocomplete dropdown absolute position change ([#1269](https://github.com/blackbaud/skyux/issues/1269)) ([#1271](https://github.com/blackbaud/skyux/issues/1271)) ([2a70add](https://github.com/blackbaud/skyux/commit/2a70addb5116510850c33d9adefdee54d4b894be))
* **components/modals:** apply correct spacing to link buttons in modal footers ([#1273](https://github.com/blackbaud/skyux/issues/1273)) ([e6d9cc8](https://github.com/blackbaud/skyux/commit/e6d9cc80288e56946473e58cb169f1749a2801ca))
* **components/popovers:** export `SkyDropdownButtonType` ([#1262](https://github.com/blackbaud/skyux/issues/1262)) ([#1263](https://github.com/blackbaud/skyux/issues/1263)) ([6fe9faf](https://github.com/blackbaud/skyux/commit/6fe9faf687f99bb6174a01b6afa5591f4729fb8f))

## [7.19.0](https://github.com/blackbaud/skyux/compare/7.18.0...7.19.0) (2023-04-13)


### Features

* **components/lists:** add inline form repeater code example and improved other examples ([#1261](https://github.com/blackbaud/skyux/issues/1261)) ([0a607b3](https://github.com/blackbaud/skyux/commit/0a607b362948e71bec1a76057814d3fdd0b3274e))
* **components/modals:** modal test harness ([#1265](https://github.com/blackbaud/skyux/issues/1265)) ([b7622f3](https://github.com/blackbaud/skyux/commit/b7622f3df24d1c1858d78ec79967094fb27e7e59))


### Bug Fixes

* **components/lookup:** revert autocomplete dropdown absolute position change ([#1269](https://github.com/blackbaud/skyux/issues/1269)) ([a631193](https://github.com/blackbaud/skyux/commit/a631193db35f36fa519221a2b0797d86f4845cab))
* **components/popovers:** export `SkyDropdownButtonType` ([#1262](https://github.com/blackbaud/skyux/issues/1262)) ([f031fab](https://github.com/blackbaud/skyux/commit/f031fabb3a2ab907066c8edf51e99a624c50b898))

## [8.0.0-alpha.20](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.19...8.0.0-alpha.20) (2023-04-12)


### Features

* **components/indicators:** use alternate Font Awesome icon for default theme when available ([#1244](https://github.com/blackbaud/skyux/issues/1244)) ([ec8e9ae](https://github.com/blackbaud/skyux/commit/ec8e9ae7d7171ecc1df434d8e38c6b5ad5de48d8))
* **components/lists:** auto-scroll window or parent when dragging repeater items ([#1253](https://github.com/blackbaud/skyux/issues/1253)) ([#1259](https://github.com/blackbaud/skyux/issues/1259)) ([2a82dd6](https://github.com/blackbaud/skyux/commit/2a82dd6157b9c85ef55de40ff27ccc8a4205e19c))


### Bug Fixes

* **components/lists:** update repeater item chevron accessibility ([#1245](https://github.com/blackbaud/skyux/issues/1245)) ([50f0a87](https://github.com/blackbaud/skyux/commit/50f0a871c9b436202e3425ac9aa37ad041cae181))
* **components/lists:** validate tags for reorderable repeater when items change ([#1255](https://github.com/blackbaud/skyux/issues/1255)) ([#1256](https://github.com/blackbaud/skyux/issues/1256)) ([3e168bc](https://github.com/blackbaud/skyux/commit/3e168bc81c2a0e4a476979ff64709c4511c96bbe))
* **components/toast:** close button hover text is incorrect ([#1247](https://github.com/blackbaud/skyux/issues/1247)) ([#1249](https://github.com/blackbaud/skyux/issues/1249)) ([81c3da5](https://github.com/blackbaud/skyux/commit/81c3da5c8fd738627b4d6bce9d813544fab62b3b))

## [7.18.0](https://github.com/blackbaud/skyux/compare/7.17.0...7.18.0) (2023-04-12)


### Features

* **components/lists:** auto-scroll window or parent when dragging repeater items ([#1253](https://github.com/blackbaud/skyux/issues/1253)) ([64f68fa](https://github.com/blackbaud/skyux/commit/64f68faaedf3ebde503414ffa37f6817c81e02c7))


### Bug Fixes

* **components/lists:** update all repeater items when items query list changes ([#1251](https://github.com/blackbaud/skyux/issues/1251)) ([f60a790](https://github.com/blackbaud/skyux/commit/f60a790a89434e8fa2135fbf571a86119be9667c))
* **components/lists:** validate tags for reorderable repeater when items change ([#1255](https://github.com/blackbaud/skyux/issues/1255)) ([1ad9e86](https://github.com/blackbaud/skyux/commit/1ad9e8600debb5baebb40715f8f5bf26abfeab23))
* **components/toast:** close button hover text is incorrect ([#1247](https://github.com/blackbaud/skyux/issues/1247)) ([83745d4](https://github.com/blackbaud/skyux/commit/83745d4df17f00e064d1341421cad1a4ccd3de21))

## [8.0.0-alpha.19](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.18...8.0.0-alpha.19) (2023-04-10)


### Features

* **components/indicators:** add ability to set aria controls and expanded states on the help inline component ([#1225](https://github.com/blackbaud/skyux/issues/1225)) ([#1230](https://github.com/blackbaud/skyux/issues/1230)) ([440c5bc](https://github.com/blackbaud/skyux/commit/440c5bc63b01d83d89b42f08e34d707a93a4a6e1))
* **components/indicators:** add ability to specify an accessibility label on help inline ([#1235](https://github.com/blackbaud/skyux/issues/1235)) ([#1236](https://github.com/blackbaud/skyux/issues/1236)) ([1a8283e](https://github.com/blackbaud/skyux/commit/1a8283ec16d4c5dc4f66b27bfb1ac88d77766825))
* **components/lists:** add sample tests for repeater ([#1220](https://github.com/blackbaud/skyux/issues/1220)) ([#1226](https://github.com/blackbaud/skyux/issues/1226)) ([72293ae](https://github.com/blackbaud/skyux/commit/72293ae63c36eeafbc58dffdcb6e9cb8700896db))


### Bug Fixes

* **components/indicators:** fix help inline background color ([#1232](https://github.com/blackbaud/skyux/issues/1232)) ([#1233](https://github.com/blackbaud/skyux/issues/1233)) ([83a47c5](https://github.com/blackbaud/skyux/commit/83a47c506d120e05acf48ea5d731c5c465fd1872))

## [7.17.0](https://github.com/blackbaud/skyux/compare/7.16.0...7.17.0) (2023-04-10)


### Features

* **components/indicators:** add ability to set aria controls and expanded states on the help inline component ([#1225](https://github.com/blackbaud/skyux/issues/1225)) ([5158062](https://github.com/blackbaud/skyux/commit/5158062074f81fb8c4dd4a7340742a112fb24aba))
* **components/indicators:** add ability to specify an accessibility label on help inline ([#1235](https://github.com/blackbaud/skyux/issues/1235)) ([4fb980a](https://github.com/blackbaud/skyux/commit/4fb980af32ee87e8f8a35ca9b0a575bbe180149c))


### Bug Fixes

* **components/indicators:** fix help inline background color ([#1232](https://github.com/blackbaud/skyux/issues/1232)) ([593c127](https://github.com/blackbaud/skyux/commit/593c127c4b5de2c8afddd2bc2ec57e559b9ee70e))

## [7.16.0](https://github.com/blackbaud/skyux/compare/7.15.0...7.16.0) (2023-04-06)


### Features

* **components/lists:** add sample tests for repeater ([#1220](https://github.com/blackbaud/skyux/issues/1220)) ([d62be38](https://github.com/blackbaud/skyux/commit/d62be383aa721b1fa84ebcbcf05d78bb04525ae0))


### Bug Fixes

* **components/lists:** don't animate repeater items collapsing on initial render ([#1219](https://github.com/blackbaud/skyux/issues/1219)) ([38fe850](https://github.com/blackbaud/skyux/commit/38fe8503cc402ab7172146a359a7cf30e64dfa99))

## [8.0.0-alpha.18](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.17...8.0.0-alpha.18) (2023-04-06)


### ⚠ BREAKING CHANGES

* **components/forms:** The typings for the single file attachment component's `SkyFileAttachmentChange` previously incorrectly listed that the `file` property would never be `undefined`. The underlying functionality has always returned `undefined` when a file is removed. Any code that did not account for the possiblility of `undefined` will need updated to account for this possiblity.

### Bug Fixes

* **components/forms:** single file attachment change event type now correctly denotes that it may be undefined ([#1223](https://github.com/blackbaud/skyux/issues/1223)) ([4693530](https://github.com/blackbaud/skyux/commit/469353038c773e308675b4d9156254fdebfeb2a9))
* **components/lists:** don't animate repeater items collapsing on initial render ([#1219](https://github.com/blackbaud/skyux/issues/1219)) ([#1221](https://github.com/blackbaud/skyux/issues/1221)) ([caf6507](https://github.com/blackbaud/skyux/commit/caf650781aa8b9d89ee4c4a5c95d1dbf0e6b6ac8))

## [8.0.0-alpha.17](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.16...8.0.0-alpha.17) (2023-04-05)


### Features

* **components/lists:** repeater test harness ([#1196](https://github.com/blackbaud/skyux/issues/1196)) ([#1209](https://github.com/blackbaud/skyux/issues/1209)) ([bd56b30](https://github.com/blackbaud/skyux/commit/bd56b30dfbfca6f3ad04be4884f05be04209b03d))
* **components/lists:** repeater visual tests ([#1182](https://github.com/blackbaud/skyux/issues/1182)) ([#1210](https://github.com/blackbaud/skyux/issues/1210)) ([508810f](https://github.com/blackbaud/skyux/commit/508810ffec731f38452f435f23566e86b5c6add4))
* **components/modals:** add `beforeClose` example to modal demo ([#1214](https://github.com/blackbaud/skyux/issues/1214)) ([#1215](https://github.com/blackbaud/skyux/issues/1215)) ([58f97d8](https://github.com/blackbaud/skyux/commit/58f97d8a2ca3ca2acd1c88bfe3cca2cb4dc1cc4e))
* **components/modals:** modal visual test ([#1181](https://github.com/blackbaud/skyux/issues/1181)) ([#1216](https://github.com/blackbaud/skyux/issues/1216)) ([cba6a36](https://github.com/blackbaud/skyux/commit/cba6a36a121918be483aa2873bde016e680f346f))


### Bug Fixes

* update `sky-emphasized` style class to `sky-font-emphasized` ([#1185](https://github.com/blackbaud/skyux/issues/1185)) ([0faf4f8](https://github.com/blackbaud/skyux/commit/0faf4f8fe7ce12ba13c31f4f7d9f627164e0618a))


### Deprecations

* **components/indicators:** deprecate use of alert without descriptionType ([#1212](https://github.com/blackbaud/skyux/issues/1212)) ([9807f94](https://github.com/blackbaud/skyux/commit/9807f94d0179e50df7d464fe8bfed524b4e93ef1))

## [7.15.0](https://github.com/blackbaud/skyux/compare/7.14.0...7.15.0) (2023-04-05)


### Features

* **components/lists:** repeater test harness ([#1196](https://github.com/blackbaud/skyux/issues/1196)) ([26dde98](https://github.com/blackbaud/skyux/commit/26dde98fc6d5b09bc33b3bec7801e60263136b62))
* **components/lists:** repeater visual tests ([#1182](https://github.com/blackbaud/skyux/issues/1182)) ([d600fbd](https://github.com/blackbaud/skyux/commit/d600fbd8c6cda62bee4fa5ae5f33a35182851d98))
* **components/modals:** add `beforeClose` example to modal demo ([#1214](https://github.com/blackbaud/skyux/issues/1214)) ([51a2038](https://github.com/blackbaud/skyux/commit/51a20387bc48dddf5a80c79bbba37b059e35b1b6))
* **components/modals:** modal visual test ([#1181](https://github.com/blackbaud/skyux/issues/1181)) ([024cebb](https://github.com/blackbaud/skyux/commit/024cebb655edcb142f07d14e3ab4ca2fce345fc7))

## [8.0.0-alpha.16](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.15...8.0.0-alpha.16) (2023-04-03)


### Features

* **components/layout:** update back-to-top styles ([#1202](https://github.com/blackbaud/skyux/issues/1202)) ([c77e2d8](https://github.com/blackbaud/skyux/commit/c77e2d89fb0436186265486e1d799e3adeeac5bc))
* **components/tabs:** address incorrect tab spacing in modals ([#1201](https://github.com/blackbaud/skyux/issues/1201)) ([e93060b](https://github.com/blackbaud/skyux/commit/e93060b730f5fd8b4b60b2faa7fc1a224b13c146))

## [8.0.0-alpha.15](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.14...8.0.0-alpha.15) (2023-03-31)


### Bug Fixes

* **components/ag-grid:** update data grid styles ([#1177](https://github.com/blackbaud/skyux/issues/1177)) ([fda425d](https://github.com/blackbaud/skyux/commit/fda425d52143c2fdf3a39279006b242b0a5db217))
* **components/data-manager:** view selector shows active view on initialization ([#1173](https://github.com/blackbaud/skyux/issues/1173)) ([76e5a4e](https://github.com/blackbaud/skyux/commit/76e5a4e6a8fc2eaebc4b59f1093cfc86e90072c1))
* **components/lookup:** use `position: absolute` for autocomplete dropdown ([#1176](https://github.com/blackbaud/skyux/issues/1176)) ([#1180](https://github.com/blackbaud/skyux/issues/1180)) ([ddf24b8](https://github.com/blackbaud/skyux/commit/ddf24b8a651e32b5b100b5e72ca311362c03114e))

## [8.0.0-alpha.14](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.13...8.0.0-alpha.14) (2023-03-30)


### Features

* **components/indicators:** deprecate use of label without `descriptionType` ([#1186](https://github.com/blackbaud/skyux/issues/1186)) ([3f0c3da](https://github.com/blackbaud/skyux/commit/3f0c3da4ad73232d6865bd87e682451148d7f25c))
* **components/pages:** deprecate the needs attention message field ([#1188](https://github.com/blackbaud/skyux/issues/1188)) ([#1195](https://github.com/blackbaud/skyux/issues/1195)) ([dcf5c4e](https://github.com/blackbaud/skyux/commit/dcf5c4e7982805b2587b67c7a47e6ab9d86e0616))


### Deprecations

* **components/forms:** deprecate radioType and checkboxType ([#1191](https://github.com/blackbaud/skyux/issues/1191)) ([#1193](https://github.com/blackbaud/skyux/issues/1193)) ([f913110](https://github.com/blackbaud/skyux/commit/f91311084631829cf292ca446b37851d01ebeaa4))

## [7.14.0](https://github.com/blackbaud/skyux/compare/7.13.0...7.14.0) (2023-03-29)


### Features

* **components/pages:** deprecate the needs attention message field ([#1188](https://github.com/blackbaud/skyux/issues/1188)) ([c96b1bc](https://github.com/blackbaud/skyux/commit/c96b1bcc9c49e46e25a06d10abd679edfe16bf5c))


### Deprecations

* **components/forms:** deprecate radioType and checkboxType ([#1191](https://github.com/blackbaud/skyux/issues/1191)) ([a5128dc](https://github.com/blackbaud/skyux/commit/a5128dc63a17cf8e2ea6acd8754077ee9fc70c45))

## [8.0.0-alpha.13](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.12...8.0.0-alpha.13) (2023-03-27)


### Features

* **components/indicators:** help inline visual test ([#1160](https://github.com/blackbaud/skyux/issues/1160)) ([#1165](https://github.com/blackbaud/skyux/issues/1165)) ([201b9c3](https://github.com/blackbaud/skyux/commit/201b9c37230f4e4ec8c9ef272125750a7fdb779f))
* **components/indicators:** icon visual test ([#1168](https://github.com/blackbaud/skyux/issues/1168)) ([#1170](https://github.com/blackbaud/skyux/issues/1170)) ([e4a70c3](https://github.com/blackbaud/skyux/commit/e4a70c3422c5bcb4f9ad43999b758acfa5a4806d))
* **components/pages:** update action hub to match current design ([#1169](https://github.com/blackbaud/skyux/issues/1169)) ([4357639](https://github.com/blackbaud/skyux/commit/4357639be5203bacaf02a6c87868a24a3dfe40d1))


### Bug Fixes

* **components/forms:** set search background transparent when not focused ([#1156](https://github.com/blackbaud/skyux/issues/1156)) ([5c7f9e1](https://github.com/blackbaud/skyux/commit/5c7f9e14b329e7745f9aab0ca754739318bdc742))
* **components/indicators:** fix SkyWaitHarnessFilters docs reference to SkyWaitHarness which incorrectly referenced SkyAlertHarness ([#1171](https://github.com/blackbaud/skyux/issues/1171)) ([#1172](https://github.com/blackbaud/skyux/issues/1172)) ([d414630](https://github.com/blackbaud/skyux/commit/d414630bffd177400f08f98e2c305bba7da1fdca))

## [7.13.0](https://github.com/blackbaud/skyux/compare/7.12.0...7.13.0) (2023-03-24)


### Features

* **components/indicators:** help inline visual test ([#1160](https://github.com/blackbaud/skyux/issues/1160)) ([915e696](https://github.com/blackbaud/skyux/commit/915e69652ec906c494cac5da2a47da7baaada709))
* **components/indicators:** icon visual test ([#1168](https://github.com/blackbaud/skyux/issues/1168)) ([00c8215](https://github.com/blackbaud/skyux/commit/00c8215c21ca11109c7abb200e088b4fec9044f6))


### Bug Fixes

* **components/indicators:** fix `SkyWaitHarnessFilters` docs reference to `SkyWaitHarness` which incorrectly referenced `SkyAlertHarness` ([#1171](https://github.com/blackbaud/skyux/issues/1171)) ([0dadf18](https://github.com/blackbaud/skyux/commit/0dadf182e8a7771f34411da0f3f026727cfa98fe))
* **components/lookup:** use `position: absolute` for autocomplete dropdown ([#1176](https://github.com/blackbaud/skyux/issues/1176)) ([2540096](https://github.com/blackbaud/skyux/commit/2540096fe165a292ccab7f71fd426eb7e60fa601))

## [8.0.0-alpha.12](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.11...8.0.0-alpha.12) (2023-03-17)


### ⚠ BREAKING CHANGES

* **components/popovers:** The dropdown component's `buttonType` input has been converted from a `string` input type to a `SkyDropdownButtonType` `string` union. It no longer supports specifying an icon to be displayed as the button content. This might cause problems if you are setting the `buttonType` input to a type of `string` in your consuming component's class.

### Features

* **components/popovers:** remove string as valid input on dropdown buttonType ([#1155](https://github.com/blackbaud/skyux/issues/1155)) ([da88367](https://github.com/blackbaud/skyux/commit/da88367d4da01cc16fc71fa1e91da5d5eaae5670))
* **components/text-editor:** add support for `dompurify@3.0.1` ([#1153](https://github.com/blackbaud/skyux/issues/1153)) ([5d2c481](https://github.com/blackbaud/skyux/commit/5d2c48123b9070f7d7d08775771a73389b21e633))
* **sdk/prettier-schematics:** add prettier dependencies to `ng update` ([#1157](https://github.com/blackbaud/skyux/issues/1157)) ([e005b33](https://github.com/blackbaud/skyux/commit/e005b33dc19bc1ea9d5d29c8907e7b6a45b554aa))


### Bug Fixes

* **components/ag-grid:** relax height style rules ([#1158](https://github.com/blackbaud/skyux/issues/1158)) ([#1162](https://github.com/blackbaud/skyux/issues/1162)) ([f4b10af](https://github.com/blackbaud/skyux/commit/f4b10af7f0847b31f9db9bb7f33de06478d4f9be))
* **components/packages:** update polyfills files for library projects ([#1159](https://github.com/blackbaud/skyux/issues/1159)) ([9e4b7fc](https://github.com/blackbaud/skyux/commit/9e4b7fcb1ef6a9f03510f41f7e74c869538f49f2))

## [7.12.0](https://github.com/blackbaud/skyux/compare/7.11.1...7.12.0) (2023-03-17)


### Features

* **components/theme:** add selected input and item colors ([#1146](https://github.com/blackbaud/skyux/issues/1146)) ([533a1f8](https://github.com/blackbaud/skyux/commit/533a1f80da76d19732831ce59c168e63cfed3e5b))


### Bug Fixes

* **components/ag-grid:** relax height style rules ([#1158](https://github.com/blackbaud/skyux/issues/1158)) ([1d8de99](https://github.com/blackbaud/skyux/commit/1d8de9991a04bc98c3c0bf770d18e5b885621312))
* **components/text-editor:** only paste text once, only reinitialize editor if already rendered ([#1143](https://github.com/blackbaud/skyux/issues/1143)) ([2482c30](https://github.com/blackbaud/skyux/commit/2482c302cd955c63176e1740eba7d0c8dd951669))

## [8.0.0-alpha.11](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.10...8.0.0-alpha.11) (2023-03-16)


### Features

* **components/layout:** remove margin from action button container ([#1152](https://github.com/blackbaud/skyux/issues/1152)) ([e0396d1](https://github.com/blackbaud/skyux/commit/e0396d1f4cfa5669cfb81a30e0d39ff913365d70))


### Bug Fixes

* **components/core:** apply default options for numeric service ([#1151](https://github.com/blackbaud/skyux/issues/1151)) ([7990727](https://github.com/blackbaud/skyux/commit/7990727234d71da42fe504fdb887d2caca877c13))
* **components/packages:** remove polyfills from `src/test.ts` ([#1149](https://github.com/blackbaud/skyux/issues/1149)) ([1381258](https://github.com/blackbaud/skyux/commit/1381258e65401640721860acb52e4b53ca7fa19d))

## [8.0.0-alpha.10](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.9...8.0.0-alpha.10) (2023-03-15)


### Features

* **components/forms:** remove bottom margin from selection box grid ([#1141](https://github.com/blackbaud/skyux/issues/1141)) ([75e91cc](https://github.com/blackbaud/skyux/commit/75e91cc89f8241bb5ddf8e13abf7e5bbaa395a55))


### Bug Fixes

* **components/ag-grid:** avoid unneeded api calls for row selection ([#1135](https://github.com/blackbaud/skyux/issues/1135)) ([#1137](https://github.com/blackbaud/skyux/issues/1137)) ([3840d49](https://github.com/blackbaud/skyux/commit/3840d49a48eee6f866619a10673213518e1851ff))
* **components/indicators:** fix disabled token color, remove new color ([#1142](https://github.com/blackbaud/skyux/issues/1142)) ([a9c0a95](https://github.com/blackbaud/skyux/commit/a9c0a95157a943e6f644558fb7775e10604f3f2f))
* **components/layout:** remove extra toolbar space in modern ([#1148](https://github.com/blackbaud/skyux/issues/1148)) ([c4d7734](https://github.com/blackbaud/skyux/commit/c4d77348264855bb82f81d04ad00f8f12a49774d))
* **components/text-editor:** only paste text once, only reinitialize editor if already rendered ([#1143](https://github.com/blackbaud/skyux/issues/1143)) ([#1144](https://github.com/blackbaud/skyux/issues/1144)) ([04556f6](https://github.com/blackbaud/skyux/commit/04556f6f2e74e8a0a061828c6982d96cb494d843))


### Reverts

* remove requirement for `esModuleInterop` ([#1107](https://github.com/blackbaud/skyux/issues/1107)) ([#1147](https://github.com/blackbaud/skyux/issues/1147)) ([6c012b9](https://github.com/blackbaud/skyux/commit/6c012b987b6c9cb948635e35a347601c18ab533a))

## [7.11.1](https://github.com/blackbaud/skyux/compare/7.11.0...7.11.1) (2023-03-14)


### Bug Fixes

* **components/ag-grid:** avoid unneeded api calls for row selection ([#1135](https://github.com/blackbaud/skyux/issues/1135)) ([6c8f9df](https://github.com/blackbaud/skyux/commit/6c8f9df1d6566de16b7962f3014d89c8d85c3df7))

## [8.0.0-alpha.9](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.8...8.0.0-alpha.9) (2023-03-14)


### Features

* **components/forms:** update selected state background colors ([#1126](https://github.com/blackbaud/skyux/issues/1126)) ([8c820dd](https://github.com/blackbaud/skyux/commit/8c820dd58905ce533743b4eb790c891897d00a55))


### Bug Fixes

* **components/indicators:** adopt `@skyux/icons@5.3.1` ([#1133](https://github.com/blackbaud/skyux/issues/1133)) ([5937000](https://github.com/blackbaud/skyux/commit/5937000d1b2fcd2ad15030062b2345ce90918ea6))

## [7.11.0](https://github.com/blackbaud/skyux/compare/7.10.1...7.11.0) (2023-03-10)


### Features

* **components/indicators:** help inline test harness ([#1124](https://github.com/blackbaud/skyux/issues/1124)) ([d418a79](https://github.com/blackbaud/skyux/commit/d418a79205600373105d65048fe032fc2462d9c9))


### Bug Fixes

* **components/ag-grid:** switch row delete overlay to only clip in stacking context ([#1123](https://github.com/blackbaud/skyux/issues/1123)) ([33b22e7](https://github.com/blackbaud/skyux/commit/33b22e7fbc2c0f931e485eaf89539ab53d42086c))

## [8.0.0-alpha.8](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.7...8.0.0-alpha.8) (2023-03-10)


### ⚠ BREAKING CHANGES

* **components/layout:** Components that expect text expand repeater to have a top margin will need to be updated to compensate for the removed margin.

### Features

* **components/indicators:** help inline test harness ([#1124](https://github.com/blackbaud/skyux/issues/1124)) ([#1127](https://github.com/blackbaud/skyux/issues/1127)) ([f0e575c](https://github.com/blackbaud/skyux/commit/f0e575c2e189153419fcd143227c1b04cc9a595c))
* **components/layout:** remove top margin from text expand repeater ([#1110](https://github.com/blackbaud/skyux/issues/1110)) ([abc27bc](https://github.com/blackbaud/skyux/commit/abc27bccd3b63a5ee9c2c7930089857142a3079d))
* **components/packages:** add schematic to set `resolveJsonModule` to `true` ([#1125](https://github.com/blackbaud/skyux/issues/1125)) ([e4b00eb](https://github.com/blackbaud/skyux/commit/e4b00eb08677f9e626ce62b50bd52974b56c1725))


### Bug Fixes

* add `@types/dragula` to dependencies of packages that use ng2-dragula ([#1121](https://github.com/blackbaud/skyux/issues/1121)) ([c94669b](https://github.com/blackbaud/skyux/commit/c94669b619221fd9eaaa818a171e86becaf8579e))
* **components/ag-grid:** remove hover states for read-only data grid([#1104](https://github.com/blackbaud/skyux/issues/1104)) ([#1113](https://github.com/blackbaud/skyux/issues/1113)) ([e9c3712](https://github.com/blackbaud/skyux/commit/e9c371230479dfaf7b0f40788a2f292d0ac90e93))
* **components/ag-grid:** switch row delete overlay to only clip in stacking context ([#1123](https://github.com/blackbaud/skyux/issues/1123)) ([#1129](https://github.com/blackbaud/skyux/issues/1129)) ([2a43fd8](https://github.com/blackbaud/skyux/commit/2a43fd86c6a49f8a984ce83f54943848831ed1d3))
* **components/phone-field:** phone field inputs now animate in modern theme ([#1101](https://github.com/blackbaud/skyux/issues/1101)) ([#1115](https://github.com/blackbaud/skyux/issues/1115)) ([0e65c97](https://github.com/blackbaud/skyux/commit/0e65c97bb6e5fd40e406506177d14ce60032a4e6))
* **components/phone-field:** placeholder text displays in all themes when searching for a country ([#1098](https://github.com/blackbaud/skyux/issues/1098)) ([#1108](https://github.com/blackbaud/skyux/issues/1108)) ([541c7a7](https://github.com/blackbaud/skyux/commit/541c7a7603dc7e31d053f5b6023cddc1824a83d1))
* remove requirement for `esModuleInterop` ([#1107](https://github.com/blackbaud/skyux/issues/1107)) ([7906fd9](https://github.com/blackbaud/skyux/commit/7906fd969af407d3f92228c65d410c35498e994d))

## [7.10.1](https://github.com/blackbaud/skyux/compare/7.10.0...7.10.1) (2023-03-09)


### Bug Fixes

* **components/ag-grid:** remove hover states for read-only data grid ([#1104](https://github.com/blackbaud/skyux/issues/1104)) ([03e41c0](https://github.com/blackbaud/skyux/commit/03e41c0930ec9245025487f68573cb388eea3c1a))
* **components/phone-field:** phone field inputs now animate in modern theme ([#1101](https://github.com/blackbaud/skyux/issues/1101)) ([46b32b9](https://github.com/blackbaud/skyux/commit/46b32b9c046fcb50a3e26b4fe3b5f285ea65903f))
* **components/phone-field:** placeholder text displays in all themes when searching for a country ([#1098](https://github.com/blackbaud/skyux/issues/1098)) ([78b53aa](https://github.com/blackbaud/skyux/commit/78b53aab4a6104b2bcd4a2c8152f1687f7fd4847))

## [8.0.0-alpha.7](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.6...8.0.0-alpha.7) (2023-03-08)


### ⚠ BREAKING CHANGES

* **components/packages:** A project name must be provided when a workspace has more than one project.
* **components/datetime:** The timepicker component's `timeFormat` input has been converted from a `string` input type to a `SkyTimepickerTimeFormatType` `string` union. This might cause problems if you are setting the `timeFormat` input to a type of `string` in your consuming comopnent's class.
* **components/lists:** The repeater component's `expandMode` input was set to allow values of type of `string` but it really only supported a handful of known `string` values represented by the `SkyRepeaterExpandModeType` `string` union. This ability to specify a `string` value has been removed. This might cause problems if you are setting the `expandMode` input to a type of `string` in your consuming component's class.
* **components/tabs:** The tabset nav button component's `buttonType` input was set to allow values of type of `string` but it really only supported a handful of known `string` values represented by the `SkyTabsetNavButtonType` `string` union. This ability to specify a `string` value has been removed. This might cause problems if you are setting the `buttonType` input to a type of `string` in your consuming component's class.

### Features

* **components/datetime:** update `timeFormat` type from string to string union ([#1077](https://github.com/blackbaud/skyux/issues/1077)) ([a4ac3c4](https://github.com/blackbaud/skyux/commit/a4ac3c45d1affa4ac4c76981856266f610927761))
* **components/lists:** update the `SkyRepeaterComponent` `expandMode` input to no longer support `string` values ([#1076](https://github.com/blackbaud/skyux/issues/1076)) ([b4219c4](https://github.com/blackbaud/skyux/commit/b4219c4bf6c8b5ce35f0178e916d924739bdfa1f))
* **components/packages:** make `--project` a required parameter for `ng add` schematics ([#1073](https://github.com/blackbaud/skyux/issues/1073)) ([c24d41f](https://github.com/blackbaud/skyux/commit/c24d41fca28ab6322b33c9e9c3b41c56e72bfefa))
* **components/tabs:** add `messageStream` and `tabsVisibleChanged` to sectioned form and deprecate public methods ([#1075](https://github.com/blackbaud/skyux/issues/1075)) ([fc57440](https://github.com/blackbaud/skyux/commit/fc5744035a1d3ec6159477bc7d9276cc509f4197))
* **components/tabs:** update the `SkyTabsetNavButtonComponent` `buttonType` input to no longer support `string` values ([#1074](https://github.com/blackbaud/skyux/issues/1074)) ([865acd0](https://github.com/blackbaud/skyux/commit/865acd0041633695645a2ec6d5de978be28d37ec))
* update ng2-dragula to 4.0.0 ([#1084](https://github.com/blackbaud/skyux/issues/1084)) ([a89c8a6](https://github.com/blackbaud/skyux/commit/a89c8a6a250601e5e74fa15e4f96bbddbda920a1))


### Bug Fixes

* **components/modals:** modal headers now use h2 elements to better follow accessibility standards ([#969](https://github.com/blackbaud/skyux/issues/969)) ([4365d1a](https://github.com/blackbaud/skyux/commit/4365d1a16fcd3ba4377ed08c983052b6756ba3a7))

## [8.0.0-alpha.6](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.5...8.0.0-alpha.6) (2023-03-03)


### Features

* **components/indicators:** icon test harness ([#994](https://github.com/blackbaud/skyux/issues/994)) ([#1069](https://github.com/blackbaud/skyux/issues/1069)) ([a5bc29b](https://github.com/blackbaud/skyux/commit/a5bc29ba6de1e3847b5ed70fdd05aa96c0f8b95d))


### Bug Fixes

* **components/ag-grid:** set header to use default text color ([#1062](https://github.com/blackbaud/skyux/issues/1062)) ([#1067](https://github.com/blackbaud/skyux/issues/1067)) ([7e5980f](https://github.com/blackbaud/skyux/commit/7e5980f89065754e8223fe4989f1fcaa90e9311a))
* **components/modals:** remove z-index rule from modal content ([#1061](https://github.com/blackbaud/skyux/issues/1061)) ([#1064](https://github.com/blackbaud/skyux/issues/1064)) ([25fc521](https://github.com/blackbaud/skyux/commit/25fc521957cb1a7d79e90034df20f89f85564035))
* **components/packages:** add content to polyfills.ts ([#1065](https://github.com/blackbaud/skyux/issues/1065)) ([a340051](https://github.com/blackbaud/skyux/commit/a340051e3afcd5dbb4da65eb83c57b47b1cc8bd6))

## [7.10.0](https://github.com/blackbaud/skyux/compare/7.9.1...7.10.0) (2023-03-03)


### Features

* **components/indicators:** icon test harness ([#994](https://github.com/blackbaud/skyux/issues/994)) ([244eb23](https://github.com/blackbaud/skyux/commit/244eb23b284060bd61e94ac71b6295e134b356a4))


### Bug Fixes

* **components/ag-grid:** set header to use default text color ([#1062](https://github.com/blackbaud/skyux/issues/1062)) ([8aa8f7e](https://github.com/blackbaud/skyux/commit/8aa8f7ed5032371a76f1117910876ae8bbe46ca8))
* **components/modals:** remove z-index rule from modal content ([#1061](https://github.com/blackbaud/skyux/issues/1061)) ([b8380fe](https://github.com/blackbaud/skyux/commit/b8380fe92bbea016c8dee7d104614a62b3baded4))

## [8.0.0-alpha.5](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.4...8.0.0-alpha.5) (2023-03-03)


### Bug Fixes

* **components/core:** only log warnings once per browser session ([#1059](https://github.com/blackbaud/skyux/issues/1059)) ([4dc1eac](https://github.com/blackbaud/skyux/commit/4dc1eac7457592f74f84c0b10c4a5e9eef3e3245))
* **components/packages:** use named export for 'update-polyfill' schematic ([#1057](https://github.com/blackbaud/skyux/issues/1057)) ([bc554d6](https://github.com/blackbaud/skyux/commit/bc554d6208329509857f290e198402e6de46fd2a))

## [8.0.0-alpha.4](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.3...8.0.0-alpha.4) (2023-03-03)


### Bug Fixes

* **components/packages:** fix `update-polyfill` schematic factory path ([#1054](https://github.com/blackbaud/skyux/issues/1054)) ([02faab3](https://github.com/blackbaud/skyux/commit/02faab3fe75532f72ca94ce1282cf38f54d2049d))

## [8.0.0-alpha.3](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.2...8.0.0-alpha.3) (2023-03-03)


### Features

* **components/core:** update dock component to fit within viewport ([#1022](https://github.com/blackbaud/skyux/issues/1022)) ([0e04a62](https://github.com/blackbaud/skyux/commit/0e04a62a5dea375dc1e1846c317bf84445fa44ba))


### Bug Fixes

* **components/packages:** add package.json to exports ([#1052](https://github.com/blackbaud/skyux/issues/1052)) ([0c40b65](https://github.com/blackbaud/skyux/commit/0c40b655cc3b21acd7d8329b0ae709f44d1c39af))

## [8.0.0-alpha.2](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.1...8.0.0-alpha.2) (2023-03-02)


### ⚠ BREAKING CHANGES

* **components/packages:** migrate to `@skyux/packages/polyfills` in project configuration ([#1033](https://github.com/blackbaud/skyux/issues/1033))
* **components/config:** In previous major versions, query string config parameter values were not decoded when retrieving them via `SkyAppRuntimeConfigParams`. Any code that decoded these values after retrieving them should be removed.
* **components/theme:** remove unused z-index SCSS vars ([#1029](https://github.com/blackbaud/skyux/issues/1029))

### Features

* **components/config:** decode query string config params ([#1028](https://github.com/blackbaud/skyux/issues/1028)) ([e893554](https://github.com/blackbaud/skyux/commit/e89355465446a3f70761f30dd97835f6658e19ac))
* **components/core:** create stacking context service ([#1004](https://github.com/blackbaud/skyux/issues/1004)) ([#1026](https://github.com/blackbaud/skyux/issues/1026)) ([4fcac3d](https://github.com/blackbaud/skyux/commit/4fcac3d41f13903f4cac12aa3adf81c473fbba7e))
* **components/core:** only log warnings once per application instance ([#1043](https://github.com/blackbaud/skyux/issues/1043)) ([b120d90](https://github.com/blackbaud/skyux/commit/b120d90ec7236fbf46769e6588a44ed258a93d40))
* **components/packages:** migrate to `@skyux/packages/polyfills` in project configuration ([#1033](https://github.com/blackbaud/skyux/issues/1033)) ([5c200e4](https://github.com/blackbaud/skyux/commit/5c200e45a64eb4c1071b9634835339712b578e16))
* **components/theme:** remove unused z-index SCSS vars ([#1029](https://github.com/blackbaud/skyux/issues/1029)) ([e4e282d](https://github.com/blackbaud/skyux/commit/e4e282df306624ebb09d042c781b8e7a7dfffd59))
* **components/theme:** update SKY UX icons version ([#1001](https://github.com/blackbaud/skyux/issues/1001)) ([#1019](https://github.com/blackbaud/skyux/issues/1019)) ([d40c72b](https://github.com/blackbaud/skyux/commit/d40c72b1e95875038683a8f9216f0a1b98e00e23))


### Bug Fixes

* **components/ag-grid:** row delete overlay did not show in modal ([#981](https://github.com/blackbaud/skyux/issues/981)) ([#1031](https://github.com/blackbaud/skyux/issues/1031)) ([9a83aad](https://github.com/blackbaud/skyux/commit/9a83aadd885396b7eed8a0e33d5c4675bc1afc1e))
* **components/ag-grid:** support domlayout normal option for layout ([#1011](https://github.com/blackbaud/skyux/issues/1011)) ([#1030](https://github.com/blackbaud/skyux/issues/1030)) ([a98c3e1](https://github.com/blackbaud/skyux/commit/a98c3e1eda1266f7afbbe57f99377be44ae8180e))
* **components/datetime:** apply stacking context ([#1035](https://github.com/blackbaud/skyux/issues/1035)) ([#1040](https://github.com/blackbaud/skyux/issues/1040)) ([7e9d6b9](https://github.com/blackbaud/skyux/commit/7e9d6b931c5e08c4a3fd17b63a3abdbbbba6234a))
* **components/forms:** only apply indeterminate styling to checkboxes ([#1016](https://github.com/blackbaud/skyux/issues/1016)) ([#1027](https://github.com/blackbaud/skyux/issues/1027)) ([95884e9](https://github.com/blackbaud/skyux/commit/95884e969d56222082d22330ad614aaade6ade76))
* **components/lookup:** apply stacking context ([#1036](https://github.com/blackbaud/skyux/issues/1036)) ([#1042](https://github.com/blackbaud/skyux/issues/1042)) ([21eca39](https://github.com/blackbaud/skyux/commit/21eca396f5a029c0003f75be91f38f4d613aacb9))
* **components/packages:** remove v7 update schematics ([#1025](https://github.com/blackbaud/skyux/issues/1025)) ([890fa75](https://github.com/blackbaud/skyux/commit/890fa75268f2604de00598551a7fb37c855e5b6c))
* **components/popovers:** apply stacking context ([#1037](https://github.com/blackbaud/skyux/issues/1037)) ([#1041](https://github.com/blackbaud/skyux/issues/1041)) ([8591a33](https://github.com/blackbaud/skyux/commit/8591a3334c422bf37241a79492570f51fbf7660a))

## [7.9.1](https://github.com/blackbaud/skyux/compare/7.9.0...7.9.1) (2023-03-01)


### Bug Fixes

* **components/datetime:** apply stacking context ([#1035](https://github.com/blackbaud/skyux/issues/1035)) ([f1dc230](https://github.com/blackbaud/skyux/commit/f1dc230dd94ae881caa3f0bc5846335f45272495))
* **components/lookup:** apply stacking context ([#1036](https://github.com/blackbaud/skyux/issues/1036)) ([4afeafb](https://github.com/blackbaud/skyux/commit/4afeafb0105d6eb289e71e24ed4f187509ebf13a))
* **components/popovers:** apply stacking context ([#1037](https://github.com/blackbaud/skyux/issues/1037)) ([746874f](https://github.com/blackbaud/skyux/commit/746874f9b0d9fd39a6e52b815a24f0cf6b54c677))

## [7.9.0](https://github.com/blackbaud/skyux/compare/7.8.1...7.9.0) (2023-02-28)


### Features

* **components/core:** create stacking context service ([#1004](https://github.com/blackbaud/skyux/issues/1004)) ([6500101](https://github.com/blackbaud/skyux/commit/6500101c41403e52f29c5fffaac63bdfdf376b3a))
* **components/core:** update dock component to fit within viewport ([#1022](https://github.com/blackbaud/skyux/issues/1022)) ([c4198f7](https://github.com/blackbaud/skyux/commit/c4198f7ca5b55d3ecf7540c1c2fcc0f33ddff5a2))

### Bug Fixes

* **components/ag-grid:** row delete overlay did not show in modal ([#981](https://github.com/blackbaud/skyux/issues/981)) ([992403b](https://github.com/blackbaud/skyux/commit/992403b7a5dcd93ef1a09b404625da85d6b8b73e))
* **components/ag-grid:** support domlayout normal option for layout ([#1011](https://github.com/blackbaud/skyux/issues/1011)) ([4b905ff](https://github.com/blackbaud/skyux/commit/4b905ff6303d1797ccd4077085b1cc1432e6acea))

## [8.0.0-alpha.1](https://github.com/blackbaud/skyux/compare/8.0.0-alpha.0...8.0.0-alpha.1) (2023-02-27)


### Bug Fixes

* **components/ag-grid:** adjust a11y test for ag-grid ([#1012](https://github.com/blackbaud/skyux/issues/1012)) ([#1013](https://github.com/blackbaud/skyux/issues/1013)) ([7a97686](https://github.com/blackbaud/skyux/commit/7a97686e81a4c554482ad80b3a4750cc4660a562))
* **components/ag-grid:** support right-align header in AG Grid 28 ([#998](https://github.com/blackbaud/skyux/issues/998)) ([#1008](https://github.com/blackbaud/skyux/issues/1008)) ([1de3f99](https://github.com/blackbaud/skyux/commit/1de3f9982cb76be64f7b7aaec1b53f162bebf24e))
* **components/core:** add clip-path option for overlay ([#980](https://github.com/blackbaud/skyux/issues/980)) ([#1010](https://github.com/blackbaud/skyux/issues/1010)) ([d2df897](https://github.com/blackbaud/skyux/commit/d2df89777a337ff160a17301bd70744b204254a4))
* **components/packages:** include `ng add` template files in public exports ([#1015](https://github.com/blackbaud/skyux/issues/1015)) ([b087324](https://github.com/blackbaud/skyux/commit/b087324015e58463f56bc9a94482bf11d287a5ec))
* **components/text-editor:** content is only pasted once into the text editor ([#997](https://github.com/blackbaud/skyux/issues/997)) ([dd99d3c](https://github.com/blackbaud/skyux/commit/dd99d3cfbc08d2707210f264071ee1e2b13e3788))

## [7.8.1](https://github.com/blackbaud/skyux/compare/7.8.0...7.8.1) (2023-02-27)


### Bug Fixes

* **components/ag-grid:** adjust a11y test for ag-grid ([#1012](https://github.com/blackbaud/skyux/issues/1012)) ([0c7ba9e](https://github.com/blackbaud/skyux/commit/0c7ba9ed3b26703eb7e4bf95c1f878be2e3968ed))
* **components/ag-grid:** support right-align header in AG Grid 28 ([#998](https://github.com/blackbaud/skyux/issues/998)) ([99c6cab](https://github.com/blackbaud/skyux/commit/99c6cab96186622d72e562bd65c8988c40a74728))
* **components/core:** add clip-path option for overlay ([#980](https://github.com/blackbaud/skyux/issues/980)) ([1707f8d](https://github.com/blackbaud/skyux/commit/1707f8d4f4a5c9c82c81d86770511f58b6170430))
* **components/forms:** only apply indeterminate styling to checkboxes ([#1016](https://github.com/blackbaud/skyux/issues/1016)) ([a0d2215](https://github.com/blackbaud/skyux/commit/a0d221547ce92529ebcb34a9ede6c7beb8933c08))
* **components/text-editor:** content is only pasted once into the text editor ([#997](https://github.com/blackbaud/skyux/issues/997)) ([#1006](https://github.com/blackbaud/skyux/issues/1006)) ([902584b](https://github.com/blackbaud/skyux/commit/902584b13d79e2c807752004adbf48aa94959b31))

## [7.8.0](https://github.com/blackbaud/skyux/compare/7.7.0...7.8.0) (2023-02-17)


### Features

* **components/theme:** update SKY UX icons version ([#1001](https://github.com/blackbaud/skyux/issues/1001)) ([8b4227c](https://github.com/blackbaud/skyux/commit/8b4227c7dbd406f5d82d45e8bfbf1d7ba11140ea))

## [8.0.0-alpha.0](https://github.com/blackbaud/skyux/compare/7.6.1...8.0.0-alpha.0) (2023-02-17)


### ⚠ BREAKING CHANGES

* support Angular 15 ([#984](https://github.com/blackbaud/skyux/issues/984))

### Features

* support Angular 15 ([#984](https://github.com/blackbaud/skyux/issues/984)) ([4cef2d0](https://github.com/blackbaud/skyux/commit/4cef2d07aa52a178f78ac5faacf483f4f7a94df8))


### Bug Fixes

* **components/ag-grid:** address accessibility test issues ([#982](https://github.com/blackbaud/skyux/issues/982)) ([#987](https://github.com/blackbaud/skyux/issues/987)) ([25f3dff](https://github.com/blackbaud/skyux/commit/25f3dff658bd8fcc84e1b2cad12ba150fb2ff306))
* **components/ag-grid:** apply lookup addClick handler ([#992](https://github.com/blackbaud/skyux/issues/992)) ([#999](https://github.com/blackbaud/skyux/issues/999)) ([257114a](https://github.com/blackbaud/skyux/commit/257114acef2b485119fd9b6f7807234ae017e52a))

## [7.7.0](https://github.com/blackbaud/skyux/compare/7.6.2...7.7.0) (2023-02-16)


### Features

* **components/action-bars:** update summary action bar to respect reserved viewport space ([#993](https://github.com/blackbaud/skyux/issues/993)) ([f0c7b19](https://github.com/blackbaud/skyux/commit/f0c7b1927ac2ebcf28ec384df70905079002a95f))


### Bug Fixes

* **components/ag-grid:** apply lookup addClick handler ([#992](https://github.com/blackbaud/skyux/issues/992)) ([86cba17](https://github.com/blackbaud/skyux/commit/86cba17923a18358c8fbd611c4517962fef79d63))
* **components/lookup:** pass `wrapperClass` to selection modal ([#996](https://github.com/blackbaud/skyux/issues/996)) ([d6786de](https://github.com/blackbaud/skyux/commit/d6786debfb700241c6eb1b51bdb20bec7778b981))

## [7.6.2](https://github.com/blackbaud/skyux/compare/7.6.1...7.6.2) (2023-02-14)


### Bug Fixes

* **components/ag-grid:** address accessibility test issues ([#982](https://github.com/blackbaud/skyux/issues/982)) ([8c1ad68](https://github.com/blackbaud/skyux/commit/8c1ad68e30b4bad30302c2ffdd0c616d83c86589))

## [7.6.1](https://github.com/blackbaud/skyux/compare/7.6.0...7.6.1) (2023-02-07)


### Bug Fixes

* **components/ag-grid:** expand the click target for column sorting ([#974](https://github.com/blackbaud/skyux/issues/974)) ([48a153b](https://github.com/blackbaud/skyux/commit/48a153b168b924573bc176d8150f97034a234e4d))
* **components/flyout:** remove unneeded optional chaining in template ([#970](https://github.com/blackbaud/skyux/issues/970)) ([adac559](https://github.com/blackbaud/skyux/commit/adac55909e5a2ab1cb5930930d230a64c397232e))

## [7.6.0](https://github.com/blackbaud/skyux/compare/7.5.0...7.6.0) (2023-02-03)


### Features

* **components/modals:** use Angular CDK focus trap within modals ([#955](https://github.com/blackbaud/skyux/issues/955)) ([c9b17b4](https://github.com/blackbaud/skyux/commit/c9b17b430e690f73c71a87cada674cbb801fc804))


### Bug Fixes

* **components/ag-grid:** header should respect sortable column config ([#971](https://github.com/blackbaud/skyux/issues/971)) ([2454aa0](https://github.com/blackbaud/skyux/commit/2454aa0bf83f37dee53bb1b7477d73f5bf9b129b))
* **components/core:** fix bug in numeric service truncateAfter not respecting 0 as valid value ([#961](https://github.com/blackbaud/skyux/issues/961)) ([935cae6](https://github.com/blackbaud/skyux/commit/935cae68ad9213a286d32c5f413bcde23f33cc49))
* **components/core:** use relative environment injector when dynamically generating components ([#952](https://github.com/blackbaud/skyux/issues/952)) ([667123c](https://github.com/blackbaud/skyux/commit/667123c03776101d778fac54f33b3181be911731))


### Reverts

* feat(components/modals): use Angular CDK focus trap within modals ([#962](https://github.com/blackbaud/skyux/issues/962)) ([283fc36](https://github.com/blackbaud/skyux/commit/283fc365198a8687328f5faa01059fdb0e39d972))


### Deprecations

* **components/modals:** tiles inside modals are deprecated; use an alternative design instead ([#965](https://github.com/blackbaud/skyux/issues/965)) ([36ddac8](https://github.com/blackbaud/skyux/commit/36ddac816725bb7e8a3f223f00f0496bc548b6cc))

## [7.5.0](https://github.com/blackbaud/skyux/compare/7.4.2...7.5.0) (2023-01-25)


### Features

* **components/router:** test harness for skyhref ([#934](https://github.com/blackbaud/skyux/issues/934)) ([1a2d7ef](https://github.com/blackbaud/skyux/commit/1a2d7ef28e100a30d2a5d755b7a4532830d2e318))


### Bug Fixes

* **components/packages:** remove Stache libraries from `ng update` package group ([#946](https://github.com/blackbaud/skyux/issues/946)) ([24bb1a9](https://github.com/blackbaud/skyux/commit/24bb1a9281c479bc334c4b7aa65997e690b62d5f))
* **components/progress-indicator:** all items are shown for waterfall progress indicators ([#954](https://github.com/blackbaud/skyux/issues/954)) ([05e7333](https://github.com/blackbaud/skyux/commit/05e7333a983b257624d68a2ba6e1f951c1235cde))
* **components/tiles:** fix appending tile components with injected dependencies ([#945](https://github.com/blackbaud/skyux/issues/945)) ([ab99728](https://github.com/blackbaud/skyux/commit/ab9972882aa42916f83fd72640960cd037d8b487))

## [7.4.2](https://github.com/blackbaud/skyux/compare/7.4.1...7.4.2) (2023-01-23)


### Bug Fixes

* **components/text-editor:** fix bug where setting autofocus and initial value before view init threw runtime error ([#947](https://github.com/blackbaud/skyux/issues/947)) ([2fc3cb4](https://github.com/blackbaud/skyux/commit/2fc3cb4d735d5735ed022299590d5c1635607a06))

## [7.4.1](https://github.com/blackbaud/skyux/compare/7.4.0...7.4.1) (2023-01-20)


### Bug Fixes

* **components/indicators:** add `display: block` to alert host component ([#939](https://github.com/blackbaud/skyux/issues/939)) ([4e9f744](https://github.com/blackbaud/skyux/commit/4e9f744d2bcaded42a489c5c34a8450fe0e3a688))
* **components/layout:** set `sm` breakpoint for action buttons without parent elements ([#944](https://github.com/blackbaud/skyux/issues/944)) ([3a93a3d](https://github.com/blackbaud/skyux/commit/3a93a3d68e3ffa334fd8286a049d1f87492671a5))
* **components/lookup:** make selection modal harness visible to docs ([#941](https://github.com/blackbaud/skyux/issues/941)) ([bca8e18](https://github.com/blackbaud/skyux/commit/bca8e185d5ce70a626379bf75398256f0873fe09))
* **components/tiles:** render tile dashboard if config is set after init ([#943](https://github.com/blackbaud/skyux/issues/943)) ([ae8e305](https://github.com/blackbaud/skyux/commit/ae8e305f59a85a47f4479b2db82afda9f29fe863))

## [7.4.0](https://github.com/blackbaud/skyux/compare/7.3.0...7.4.0) (2023-01-18)


### Features

* **components/lookup:** add selection modal service ([#931](https://github.com/blackbaud/skyux/issues/931)) ([7d6bc6e](https://github.com/blackbaud/skyux/commit/7d6bc6e40fdbee577353e82e48be756139b0f6b1))


### Bug Fixes

* **components/colorpicker:** colorpicker selection change updates both reactive forms and template forms ([#926](https://github.com/blackbaud/skyux/issues/926)) ([4e7b735](https://github.com/blackbaud/skyux/commit/4e7b73519320b705ca64fe842ede2a72c0adba5b))

## [7.3.0](https://github.com/blackbaud/skyux/compare/7.2.0...7.3.0) (2023-01-13)


### Features

* **components/a11y:** skip link test harness ([#920](https://github.com/blackbaud/skyux/issues/920)) ([9964051](https://github.com/blackbaud/skyux/commit/9964051fd6df74272213c7463df27af5d3e50d68))
* **components/indicators:** wait test harness ([#919](https://github.com/blackbaud/skyux/issues/919)) ([dcc958b](https://github.com/blackbaud/skyux/commit/dcc958bfac4558f92b444d97f94cc158a5b4b9f8))


### Bug Fixes

* **components/flyout:** flyout close button is visible ([#930](https://github.com/blackbaud/skyux/issues/930)) ([a2939e6](https://github.com/blackbaud/skyux/commit/a2939e6156c2f52ac059f85c09cd1ca80f4a3fcf))

## [7.2.0](https://github.com/blackbaud/skyux/compare/7.1.4...7.2.0) (2023-01-11)


### Features

* **components/theme:** switch to css custom properties ([#905](https://github.com/blackbaud/skyux/issues/905)) ([01381b7](https://github.com/blackbaud/skyux/commit/01381b705f7d7da276fd61270be824ec1ac4f195))


### Reverts

* **components/indicators:** `SkyWaitService`'s `blockingWrap` and `nonBlockingWrap` methods now take in argument objects and the versions which take in an `Observable` are deprecated ([#922](https://github.com/blackbaud/skyux/pull/922)) ([36bd04](https://github.com/blackbaud/skyux/commit/36bd04507058c925a68c4a2cd778356b843defac))

## [7.1.4](https://github.com/blackbaud/skyux/compare/7.1.3...7.1.4) (2023-01-09)


### Bug Fixes

* **components/packages:** ng-add install current @angular/cdk ([#916](https://github.com/blackbaud/skyux/issues/916)) ([3b2118f](https://github.com/blackbaud/skyux/commit/3b2118f1ef6ed4d7da51f8fba8fd578795cb3bf3))

## [7.1.3](https://github.com/blackbaud/skyux/compare/7.1.2...7.1.3) (2023-01-06)


### Bug Fixes

* **components/config:** add `angularSettings` to `SkyuxConfig` ([#915](https://github.com/blackbaud/skyux/issues/915)) ([99a5d92](https://github.com/blackbaud/skyux/commit/99a5d929e42ad0ab25d0eeb3f04d7695e51f80e6))
* **components/forms:** inline help within an input box now displays focus only around the help inline ([#899](https://github.com/blackbaud/skyux/issues/899)) ([1acb5c4](https://github.com/blackbaud/skyux/commit/1acb5c4c4a2c8b19cc28c7d787dd17e49892fcf3))
* **components/forms:** selection box no longer errors if responsive classes are updated prior to Angular fully rendering parent elements ([#910](https://github.com/blackbaud/skyux/issues/910)) ([e08316c](https://github.com/blackbaud/skyux/commit/e08316c108a7e499610b5d5fcf1d2ee049fa0f27))
* **sdk/e2e-schematics:** bug fixes during component-e2e and story generation ([#904](https://github.com/blackbaud/skyux/issues/904)) ([c2e54a8](https://github.com/blackbaud/skyux/commit/c2e54a83dfc6a0b64a10086aa48b7177e8130427))
* **sdk/prettier-schematics:** configure Prettier if .vscode folder exists ([#914](https://github.com/blackbaud/skyux/issues/914)) ([17ba286](https://github.com/blackbaud/skyux/commit/17ba286193c0979531e5dd4d4466428da19fc3f2))

## [7.1.2](https://github.com/blackbaud/skyux/compare/7.1.1...7.1.2) (2022-12-22)


### Bug Fixes

* **components/forms:** remove checkbox label margin when field is required ([#897](https://github.com/blackbaud/skyux/issues/897)) ([9241c55](https://github.com/blackbaud/skyux/commit/9241c55e41c53f0a89a63728e5f8b22951610341))
* **components/forms:** update file attachment button label to match updated standards ([#894](https://github.com/blackbaud/skyux/issues/894)) ([8e642c6](https://github.com/blackbaud/skyux/commit/8e642c618932d1984504e140bdc14d7fa0003c5a))


### Deprecations

* **components/indicators:** `SkyWaitService`'s `blockingWrap` and `nonBlockingWrap` methods now take in argument objects and the versions which take in an `Observable` are deprecated ([#900](https://github.com/blackbaud/skyux/issues/900)) ([55faaa2](https://github.com/blackbaud/skyux/commit/55faaa28424e388271aa33a17de80d7f08e225cb))

## [7.1.1](https://github.com/blackbaud/skyux/compare/7.1.0...7.1.1) (2022-12-16)


### Bug Fixes

* **components/lookup:** show more modal populates with current search text when triggered via the search button ([#885](https://github.com/blackbaud/skyux/issues/885)) ([da86ddf](https://github.com/blackbaud/skyux/commit/da86ddfb40702c27d9959a3e3a37c3cd1bab4d48))
* **components/modals:** ensure confirmation modals include accessibility labels ([#888](https://github.com/blackbaud/skyux/issues/888)) ([2225c3a](https://github.com/blackbaud/skyux/commit/2225c3a65c5c3732803f83f67379d07f54ec3919))

## [7.1.0](https://github.com/blackbaud/skyux/compare/7.0.0...7.1.0) (2022-12-14)


### Features

* **components/indicators:** update key-info to use css custom properties ([#884](https://github.com/blackbaud/skyux/issues/884)) ([31c661f](https://github.com/blackbaud/skyux/commit/31c661ff742ba3c05fccceebf1e73ca67c436f65))
* **components/packages:** update package group versions ([#877](https://github.com/blackbaud/skyux/issues/877)) ([f932ed0](https://github.com/blackbaud/skyux/commit/f932ed09f5e0002e256c5536ccc1752dedc9db94))


### Bug Fixes

* **components/core:** hide viewkeeper overflow ([#880](https://github.com/blackbaud/skyux/issues/880)) ([60882fc](https://github.com/blackbaud/skyux/commit/60882fc7181f425b18a8d41ddb682f5541bf0d27))
* **components/flyout:** viewkeeper z-index adjustment ([#873](https://github.com/blackbaud/skyux/issues/873)) ([a8d7393](https://github.com/blackbaud/skyux/commit/a8d73934fa8490c8c205b52819386d022763b902))
* **components/indicators:** satisfy color contrast rules in modern theme ([#748](https://github.com/blackbaud/skyux/issues/748)) ([0a43a91](https://github.com/blackbaud/skyux/commit/0a43a9155bbc3aa12e7f9ed36f429572dfc23f8a))
* **components/modals:** viewkeeper z-index adjustment ([#876](https://github.com/blackbaud/skyux/issues/876)) ([4925dd9](https://github.com/blackbaud/skyux/commit/4925dd98666e244e461a0811a40261066d4da67d))

## [7.0.0](https://github.com/blackbaud/skyux/compare/7.0.0-beta.19...7.0.0) (2022-12-05)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** upgrade to [AG Grid 28](https://www.ag-grid.com/changelog/?fixVersion=28.0.0), which includes breaking changes
* **components/config:** The config params `get` function was updated to accurately reflect that it may return undefined. To address this change, account for a possible undefined value wherever you are using the `get` function.
* **components/datetime:** The 'SkyFuzzyDatepickerInputDirective' included a nonfunctional input 'skyFuzzyDatepickerInput' to support backward compatibility. The input can be removed from consumer templates without loss of functionality.
* **components/errors:** Unit tests that expect this extra whitespace will need to be updated.
* **components/forms:** The `SkyFileDrop` and `SkyFileAttachment` components' `validateFn` input type was updated to receive a `SkyFileType` parameter and return a string or undefined. To address this, ensure all `validateFn` inputs have the correct parameter and return types.
* **components/forms:** The radio component's `radioType` input was set to a type of `string`, but it really only accepts a handful of known string values. These values are represented by the new `SkyRadioType` string union. This might cause problems if you are setting the `radioType` input to a type of `string` in your consuming component's class.
* **components/forms:** This change updates the `SkyCheckboxChange` type to be an interface instead of a class. To address this, remove any instances of instantiating the `SkyCheckboxChange` class and instead create an object that uses the interface type.
* **components/forms:** use `EventEmitter` for radio component outputs (#732)
* **components/indicators:** This change removes support for `alertType` on the alert component being an unaccepted string. To address this change, change the `alertType` to an accepted `SkyIndicatorTypeIcon` or remove it to use the default `alertType` of `'warning'`.
* **components/indicators:** This change updates the types accepted by the key info component's layout property. To address this change, only pass 'horizontal' or 'vertical' to the property, and use the type `SkyKeyInfoLayoutType` if typing variables.
* **components/layout:** This change removes the `SkyFluidGridGutterSize` enum and the numerical options (0, 1, 2) from `SkyFluidGridGutterSizeType`. To address this, only use the strings 'small', 'medium', and 'large' for  the fluid grid component's `gutterSize` property, and use `SkyFluidGridGutterSizeType` for Typescript typing.
* **components/modals:** `dynamicComponentService` is now a required parameter of `SkyModalService`. To address this change, provide the `dynamicComponentService` wherever you are constructing the `SkyModalService` or any mocks extending it  for unit testing.
* **components/modals:** `SkyConfirmButton`'s `styleType` will only accept predefined strings of type `SkyConfirmButtonStyleType`. To address this, ensure `styleType` is only being set to a supported value.
* **components/modals:** `SkyModalConfigurationInterface.providers` accepts an array of `StaticProvider`s instead of any value.
* **components/modals:** The `SkyConfirmButton` component is intended for internal use only and is removed from the exported API. To address this, remove any usages of the `SkyConfirmButton` component.
* **components/tabs:** This change removes support for not using a finish navigation button with the previous and next wizard navigation buttons. To address this change, remove other save or finish buttons and use the `sky-tabset-nav-button` of type `finish` instead.
* add support for Angular 14 (#539)

### Features

* **components/ag-grid:** add inline help support using custom header components ([#787](https://github.com/blackbaud/skyux/issues/787)) ([809bac6](https://github.com/blackbaud/skyux/commit/809bac657cddcc5994ee140cd82910754baf8e3a))
* **components/ag-grid:** upgrade to AG Grid 28 ([#617](https://github.com/blackbaud/skyux/issues/617)) ([2c1e2ad](https://github.com/blackbaud/skyux/commit/2c1e2adfc3546b630e9d124eeaf9e95d9c9aa4fa))
* **components/angular-tree-component:** add inline help support for angular tree component ([#659](https://github.com/blackbaud/skyux/issues/659)) ([3fbabf2](https://github.com/blackbaud/skyux/commit/3fbabf28cb406a220aa4d7dbfe282b8a81e6365a))
* **components/autonumeric:** change autonumeric from a dependency to a peer dependency ([#741](https://github.com/blackbaud/skyux/issues/741)) ([b1e4706](https://github.com/blackbaud/skyux/commit/b1e47060e1f095c95b1753ce7a8248715c9f8618))
* **components/config:** add more specific typing to config params function return types ([#668](https://github.com/blackbaud/skyux/issues/668)) ([102cd0a](https://github.com/blackbaud/skyux/commit/102cd0a97a5b64c78e469b462fe1f59601e44557))
* **components/core:** add ability to provide a parent injector when constructing components via the `SkyDynamicComponentService` ([#793](https://github.com/blackbaud/skyux/issues/793)) ([5b3fefa](https://github.com/blackbaud/skyux/commit/5b3fefab6b84e7144c641f97fe6668c9f4cf4b29))
* **components/datetime:** make 'moment' a peer dependency ([#615](https://github.com/blackbaud/skyux/issues/615)) ([9bb61f9](https://github.com/blackbaud/skyux/commit/9bb61f92acdb976d39fc3bc9fc179d63d0ef6ae7))
* **components/forms:** change `SkyCheckboxChange` type to an interface ([#597](https://github.com/blackbaud/skyux/issues/597)) ([2c3c1e9](https://github.com/blackbaud/skyux/commit/2c3c1e9643c7008f91aad6138aa7649aa095aa97))
* **components/forms:** change radio component's `radioType` input property to be more strongly typed ([34e9332](https://github.com/blackbaud/skyux/commit/34e933208706bea063ef95de57568a9b3488e706))
* **components/forms:** support status indicator errors for input box ([#633](https://github.com/blackbaud/skyux/issues/633)) ([#695](https://github.com/blackbaud/skyux/issues/695)) ([7d15414](https://github.com/blackbaud/skyux/commit/7d15414f4d5bdae50b5352d6d73354642376bdc2))
* **components/forms:** update file attachment validateFn inputs to more specific type ([#669](https://github.com/blackbaud/skyux/issues/669)) ([95b7ab5](https://github.com/blackbaud/skyux/commit/95b7ab59f6352a591dcff17da5d76c3e9c4d3325))
* **components/indicators:** change `alertType` to `SkyIndicatorIconType` ([#683](https://github.com/blackbaud/skyux/issues/683)) ([9081186](https://github.com/blackbaud/skyux/commit/90811866e56e772f95422db308ed7caf801cfac0))
* **components/indicators:** remove bottom margin from alert component ([#648](https://github.com/blackbaud/skyux/issues/648)) ([5bd8762](https://github.com/blackbaud/skyux/commit/5bd87621ba412cebb38285b6e9ece256e07bbe6b))
* **components/indicators:** remove support for key info layout string type ([#587](https://github.com/blackbaud/skyux/issues/587)) ([ffac254](https://github.com/blackbaud/skyux/commit/ffac254c75e600f044147a6ed5946eafee75e8c9))
* **components/indicators:** update inline help emitter type to void ([#584](https://github.com/blackbaud/skyux/issues/584)) ([878b6de](https://github.com/blackbaud/skyux/commit/878b6ded9c2c2d967af751e52a64d1ce2a1be741))
* **components/layout:** remove deprecated fluid grid gutter size options ([#585](https://github.com/blackbaud/skyux/issues/585)) ([338771d](https://github.com/blackbaud/skyux/commit/338771d3d43d96c057aa0957fc8a401d1a761ac9))
* **components/lists:** show sort button caret on small screens ([#774](https://github.com/blackbaud/skyux/issues/774)) ([2be4513](https://github.com/blackbaud/skyux/commit/2be4513b5d142d05d20bae4e3c98888563ddd0b5))
* **components/lists:** sort and tabs dropdown style tweaks ([#851](https://github.com/blackbaud/skyux/issues/851)) ([d6c6a99](https://github.com/blackbaud/skyux/commit/d6c6a999299f935914523e8e2bf0e7fabc6143ec))
* **components/lookup:** deprecate search inputs ([#647](https://github.com/blackbaud/skyux/issues/647)) ([74396bb](https://github.com/blackbaud/skyux/commit/74396bb18906e82e86fa920276c8f709bd5b0143))
* **components/modals:** add inline-help support for modals ([#598](https://github.com/blackbaud/skyux/issues/598)) ([92b49c9](https://github.com/blackbaud/skyux/commit/92b49c9e1e084e70ed1b03fad2683cc51fc3f265))
* **components/modals:** improve `SkyModalConfigurationInterface.providers` type ([#665](https://github.com/blackbaud/skyux/issues/665)) ([a65dae0](https://github.com/blackbaud/skyux/commit/a65dae0642b45764fed92d9671e2830e0f1cc24e))
* **components/modals:** make `dynamicComponentService` required in `SkyModalService` constructor ([#674](https://github.com/blackbaud/skyux/issues/674)) ([c7c60f2](https://github.com/blackbaud/skyux/commit/c7c60f273c8bb988bcd7908282ba623723e861e0))
* **components/modals:** remove 'string' from `SkyConfirmButton`'s `styleType` type ([#664](https://github.com/blackbaud/skyux/issues/664)) ([8fda84e](https://github.com/blackbaud/skyux/commit/8fda84ebf9afa68e0c436578dbb6177f6cc7bfdd))
* **components/modals:** remove public export of confirm button ([#656](https://github.com/blackbaud/skyux/issues/656)) ([f465207](https://github.com/blackbaud/skyux/commit/f46520739ebf874d759efa372a809d19cee3afb6))
* **components/popovers:** improve dropdown styling ([#818](https://github.com/blackbaud/skyux/issues/818)) ([da10e69](https://github.com/blackbaud/skyux/commit/da10e696d5b01d44df3f29d7b650d6f567703012))
* **components/progress-indicator:** add inline-help support for progress indicator ([#599](https://github.com/blackbaud/skyux/issues/599)) ([ac3ec1f](https://github.com/blackbaud/skyux/commit/ac3ec1f4c2c2a3c0483b503b253cd7e8460ba72f))
* **components/tabs:** add descriptive aria label to tab buttons ([#586](https://github.com/blackbaud/skyux/issues/586)) ([#660](https://github.com/blackbaud/skyux/issues/660)) ([9a01d54](https://github.com/blackbaud/skyux/commit/9a01d549d498a9616d16aae4e3334b878372da3e))
* **components/tabs:** remove support for not using a finish nav button ([#618](https://github.com/blackbaud/skyux/issues/618)) ([cdd8a8f](https://github.com/blackbaud/skyux/commit/cdd8a8f4a58bb072bf93553d5f97509c4882e644))
* **components/tabs:** wizard keyboard nav and roles ([#558](https://github.com/blackbaud/skyux/issues/558)) ([49c7872](https://github.com/blackbaud/skyux/commit/49c7872239f9bacbc52839ab1d5d59b342186597))
* **components/tiles:** add inline help support for tile dashboard ([#563](https://github.com/blackbaud/skyux/issues/563)) ([#567](https://github.com/blackbaud/skyux/issues/567)) ([2377a7f](https://github.com/blackbaud/skyux/commit/2377a7f9ecf5af8616a4b5fee5da9bcd14c6d73d))
* **components/toast:** improve toast service `openComponent` `component` param type ([#667](https://github.com/blackbaud/skyux/issues/667)) ([8ffa182](https://github.com/blackbaud/skyux/commit/8ffa182538269488b561fda377dc677927f0e227))
* **sdk/testing:** add support for `axe-core@^4.5.2` ([#822](https://github.com/blackbaud/skyux/issues/822)) ([095509a](https://github.com/blackbaud/skyux/commit/095509a86cb9b3b2c6542670d270c953993ab9ad))
* **sdk/testing:** change axe-core from a dependency to a peer dependency ([#746](https://github.com/blackbaud/skyux/issues/746)) ([bbef42a](https://github.com/blackbaud/skyux/commit/bbef42a2793ce8ac88e21a52e43a3ae41efa1e92))
* add support for Angular 14 ([#539](https://github.com/blackbaud/skyux/issues/539)) ([bc28ca0](https://github.com/blackbaud/skyux/commit/bc28ca0df0183146f92482c396409d0369ae4532))
* add support for Angular 14.2.11 ([#854](https://github.com/blackbaud/skyux/issues/854)) ([9277c58](https://github.com/blackbaud/skyux/commit/9277c58daebd9ec2c8f3a8a36d2cd77ac641e252))
* update page and split view components to support docking content to the available viewport ([#688](https://github.com/blackbaud/skyux/issues/688)) ([158b262](https://github.com/blackbaud/skyux/commit/158b2627db4ab6a14a1d4e049a29b50280d36ec3))

### Bug Fixes

* **apps/code-examples:** fix data entry grid inline help example ([#853](https://github.com/blackbaud/skyux/issues/853)) ([0d55bf7](https://github.com/blackbaud/skyux/commit/0d55bf75720cee1f581c64ed9f2e207480ec793e))
* **components/ag-grid:** option to show horizontal scrollbar at top when using trackpad ([#552](https://github.com/blackbaud/skyux/issues/552)) ([#578](https://github.com/blackbaud/skyux/issues/578)) ([1f2d314](https://github.com/blackbaud/skyux/commit/1f2d31425158002940f5379db35d23e9c45463d6))
* **components/ag-grid:** remove `const` from `enum SkyCellClass` ([#844](https://github.com/blackbaud/skyux/issues/844)) ([4dcfa1e](https://github.com/blackbaud/skyux/commit/4dcfa1ee57dc77dd148e9518a452cd846fbfdfc3))
* **components/ag-grid:** remove aria-label from currency cell renderer ([#750](https://github.com/blackbaud/skyux/issues/750)) ([1343d3d](https://github.com/blackbaud/skyux/commit/1343d3d7efaa649f092e1d1d6bd551012178108b))
* **components/angular-tree-component:** replace aria-owns with adjustments to the tree node markup ([#758](https://github.com/blackbaud/skyux/issues/758)) ([beb0a21](https://github.com/blackbaud/skyux/commit/beb0a21608d59f71c3d7ade80398efd0a619570b))
* **components/angular-tree-component:** set 'aria-owns' to address a11y violation ([#666](https://github.com/blackbaud/skyux/issues/666)) ([cab7dae](https://github.com/blackbaud/skyux/commit/cab7dae2fcbb3eb9ce4a0efe9793995aedd52ddd))
* **components/data-manager:** mark for check when isActive changes ([#810](https://github.com/blackbaud/skyux/issues/810)) ([cf72fec](https://github.com/blackbaud/skyux/commit/cf72fec594ad05fa27da7247fe9a5c34f40e1505))
* **components/datetime:** remove nonfunctional 'skyFuzzyDatepickerInput' input from fuzzy date ([#591](https://github.com/blackbaud/skyux/issues/591)) ([b86e0ae](https://github.com/blackbaud/skyux/commit/b86e0aea90565d4f4e0c84041b1c02db15c53bbd))
* **components/errors:** remove extra whitespace around error description ([#733](https://github.com/blackbaud/skyux/issues/733)) ([3644555](https://github.com/blackbaud/skyux/commit/364455589141d5233d57939bfac1204058a16ce7))
* **components/errors:** set `ariaLabelledBy` for error modals to satisfy accessibility rules ([#819](https://github.com/blackbaud/skyux/issues/819)) ([ec7311a](https://github.com/blackbaud/skyux/commit/ec7311a76aebeedb02bcfdaefbff0e530368400f))
* **components/forms:** allow character count indicator and limit to be set in either order ([#826](https://github.com/blackbaud/skyux/issues/826)) ([9b013f9](https://github.com/blackbaud/skyux/commit/9b013f99fe105aa72df5b096e2cb276aac4e5abc))
* **components/forms:** allow toggle label to wrap ([#777](https://github.com/blackbaud/skyux/issues/777)) ([#789](https://github.com/blackbaud/skyux/issues/789)) ([1deaa9c](https://github.com/blackbaud/skyux/commit/1deaa9c0c0f700603d0f974b3b73196b9e18cf36))
* **components/forms:** constrain input box textarea height to prevent text overlapping with label ([#796](https://github.com/blackbaud/skyux/issues/796)) ([502a2c2](https://github.com/blackbaud/skyux/commit/502a2c23ac07599dc667cb670f9649615c56de5d))
* **components/forms:** revert accidental breaking change of the checkbox component's id property ([#852](https://github.com/blackbaud/skyux/issues/852)) ([#856](https://github.com/blackbaud/skyux/issues/856)) ([9d8a5df](https://github.com/blackbaud/skyux/commit/9d8a5dfdffa3cf5c87ac9fa74aac6b8bd0a66066))
* **components/forms:** set radio group 'aria-owns' to satisfy accessibility rules ([#671](https://github.com/blackbaud/skyux/issues/671)) ([32f1e1e](https://github.com/blackbaud/skyux/commit/32f1e1e2731e1ba5260d3ebe159a37370f950aa2))
* **components/forms:** use `EventEmitter` for radio component outputs ([#732](https://github.com/blackbaud/skyux/issues/732)) ([0b717db](https://github.com/blackbaud/skyux/commit/0b717dba0441c3c94c31aaa3cb46e8af286fea86))
* **components/forms:** use a label instead of a button as the wrapper ([#687](https://github.com/blackbaud/skyux/issues/687)) ([f2f2039](https://github.com/blackbaud/skyux/commit/f2f2039c9da142d01c5b0f3444616209cb17a15c))
* **components/indicators:** adjust help inline margin to 5 px ([#780](https://github.com/blackbaud/skyux/issues/780)) ([08f1487](https://github.com/blackbaud/skyux/commit/08f148708f3d860a8984bfd316ee234d25906f59))
* **components/indicators:** set wait component role to 'progressbar' ([#655](https://github.com/blackbaud/skyux/issues/655)) ([7612e6b](https://github.com/blackbaud/skyux/commit/7612e6ba917746539dac4aff039ca29940630fb3))
* **components/indicators:** use attribute binding on the tokens component to avoid duplicate 'role' values ([#803](https://github.com/blackbaud/skyux/issues/803)) ([a48e94d](https://github.com/blackbaud/skyux/commit/a48e94d3853c16edeece5d632f7c49cef573a532))
* **components/indicators:** use role 'grid' for tokens component ([#712](https://github.com/blackbaud/skyux/issues/712)) ([774eb3d](https://github.com/blackbaud/skyux/commit/774eb3dbd05469095da9197402e2507da0f8563c))
* **components/inline-form:** remove inline form race condition ([#670](https://github.com/blackbaud/skyux/issues/670)) ([bfcb7fd](https://github.com/blackbaud/skyux/commit/bfcb7fd7fbec01d8eb93ccad0001732b227fb775))
* **components/layout:** add display: block to sky-box so spacing classes can be applied ([#846](https://github.com/blackbaud/skyux/issues/846)) ([2247099](https://github.com/blackbaud/skyux/commit/22470992507d658a5fadcebaef506fa0c28e408e))
* **components/layout:** allow strict templates to use `backToTop` directive without square brackets ([#737](https://github.com/blackbaud/skyux/issues/737)) ([9f3e890](https://github.com/blackbaud/skyux/commit/9f3e890fc7a2950cc332345bc2cc04a85243dbaa))
* **components/layout:** animate text expand consistently when the expansion state changes ([#592](https://github.com/blackbaud/skyux/issues/592)) ([9e468f5](https://github.com/blackbaud/skyux/commit/9e468f5833b5bccfc35a3e50f2d25ec47359a31c))
* **components/layout:** animate text expand repeater consistently when the expansion state changes ([#602](https://github.com/blackbaud/skyux/issues/602)) ([62ddece](https://github.com/blackbaud/skyux/commit/62ddece3009240be335b8b9f37fd9d85d915cb12))
* **components/layout:** help inline modern theme styles follow design guidelines ([#845](https://github.com/blackbaud/skyux/issues/845)) ([76869f1](https://github.com/blackbaud/skyux/commit/76869f1fcd9a47a50674784595382faeb59a092a))
* **components/layout:** remove bottom margin from description lists ([#767](https://github.com/blackbaud/skyux/issues/767)) ([ed9994b](https://github.com/blackbaud/skyux/commit/ed9994b74e95498e66af2968ccf50900209b7236))
* **components/lists:** adjust vertical alignment on repeater item drag controls ([#859](https://github.com/blackbaud/skyux/issues/859)) ([e1ed920](https://github.com/blackbaud/skyux/commit/e1ed9209f2a6fc906e0622210a8c79779da52410))
* **components/lists:** use 'grid' role for selectable repeaters ([#751](https://github.com/blackbaud/skyux/issues/751)) ([64a4c86](https://github.com/blackbaud/skyux/commit/64a4c863b5619d508195643c90d7be1254dbfd3a))
* **components/lookup:** lookup control value accessor uses a copy of passed in arrays instead of using the original array directly ([#850](https://github.com/blackbaud/skyux/issues/850)) ([c0ebdab](https://github.com/blackbaud/skyux/commit/c0ebdab4d83719c82a9ce7f03c5d6327d15f49fd))
* **components/lookup:** lookup dropdown repositions when multiline tokens are changed ([#849](https://github.com/blackbaud/skyux/issues/849)) ([71c8caa](https://github.com/blackbaud/skyux/commit/71c8caada9a4758daef61f6ef23cccfb3cc04517))
* **components/lookup:** modern search clickbox takes up entire input box ([#677](https://github.com/blackbaud/skyux/issues/677)) ([#679](https://github.com/blackbaud/skyux/issues/679)) ([2b70b38](https://github.com/blackbaud/skyux/commit/2b70b383a69bbe0c7028e0fdfaeb129d0c6fb1fa))
* **components/lookup:** remove ARIA label from non-functional search icon ([#654](https://github.com/blackbaud/skyux/issues/654)) ([0225d2c](https://github.com/blackbaud/skyux/commit/0225d2cf24135eca63b4e22c9cc07f14b93fcfe0))
* **components/lookup:** search icon is placed within input when not using an input box or the show more functionality ([#701](https://github.com/blackbaud/skyux/issues/701)) ([#704](https://github.com/blackbaud/skyux/issues/704)) ([ef2862a](https://github.com/blackbaud/skyux/commit/ef2862afc2a85bb682da3ba5b6edf0ae233fad3e))
* **components/lookup:** set `aria-expanded` to true on the autocomplete component when the dropdown is open ([#544](https://github.com/blackbaud/skyux/issues/544)) ([1aa059d](https://github.com/blackbaud/skyux/commit/1aa059d5892ce4a3f7da206ac353e18fb71f0614))
* **components/modals:** remove leading and trailing whitespace from confirm elements when `preserveWhiteSpace` is `true` ([#786](https://github.com/blackbaud/skyux/issues/786)) ([b001bea](https://github.com/blackbaud/skyux/commit/b001bea5916afe66863ca49b6d11d5a949a3c590))
* **components/modals:** set modal content tabindex to make scrollable area focusable ([#619](https://github.com/blackbaud/skyux/issues/619)) ([#625](https://github.com/blackbaud/skyux/issues/625)) ([ec2bc10](https://github.com/blackbaud/skyux/commit/ec2bc10aa3869c2a9aebdcb2c70c22710482099d))
* **components/modals:** unsubscribe from preset button observable once the buttons have been emitted ([#640](https://github.com/blackbaud/skyux/issues/640)) ([a8a87ff](https://github.com/blackbaud/skyux/commit/a8a87ff8e0eeed44a73f4260d8998291b2ef8fa3))
* **components/packages:** add compat stylesheet to angular.json only if needed ([#728](https://github.com/blackbaud/skyux/issues/728)) ([c7ac8d1](https://github.com/blackbaud/skyux/commit/c7ac8d1880536702d00ca7283c57979595306310))
* **components/packages:** add compat stylesheet to project source roots ([#726](https://github.com/blackbaud/skyux/issues/726)) ([68393f4](https://github.com/blackbaud/skyux/commit/68393f43dca19fa91376149707f26032d9b74cac))
* **components/packages:** install `moment` only if `@skyux/datetime` is a dependency ([#743](https://github.com/blackbaud/skyux/issues/743)) ([11484e4](https://github.com/blackbaud/skyux/commit/11484e4040197cbb7c6d41ddb91d48eef7140599))
* **components/packages:** recognize leading tilde and relative paths when fixing SCSS imports ([#735](https://github.com/blackbaud/skyux/issues/735)) ([30e9817](https://github.com/blackbaud/skyux/commit/30e9817e8a7fe0344f26f1c2206df158e8c72cfa))
* **components/packages:** remove forward slash to compat stylesheet in angular.json ([#696](https://github.com/blackbaud/skyux/issues/696)) ([5b7eb4b](https://github.com/blackbaud/skyux/commit/5b7eb4b5d4bae82847ac6607241558cbdd4c2d39))
* **components/packages:** remove package before installing it to prevent duplicates ([#839](https://github.com/blackbaud/skyux/issues/839)) ([89a990f](https://github.com/blackbaud/skyux/commit/89a990fb3d48edb0a70e5758d25dbd510b621fc1))
* **components/pages:** update needs-attention to match box design ([#582](https://github.com/blackbaud/skyux/issues/582)) ([#611](https://github.com/blackbaud/skyux/issues/611)) ([f1619a7](https://github.com/blackbaud/skyux/commit/f1619a7df407243614fd35396ca9576fd6b6de45))
* **components/phone-field:** validate new area codes as valid ([#634](https://github.com/blackbaud/skyux/issues/634)) ([#637](https://github.com/blackbaud/skyux/issues/637)) ([636143d](https://github.com/blackbaud/skyux/commit/636143d65e03021f6eac98baeba04244eb2bf150))
* **components/tabs:** address accessibility violations in tabset component ([#806](https://github.com/blackbaud/skyux/issues/806)) ([08ba3cf](https://github.com/blackbaud/skyux/commit/08ba3cfbe48321090600255c9b49c23822ef234d))
* **components/tabs:** fix a11y violations for wizard and vertical tabs ([#651](https://github.com/blackbaud/skyux/issues/651)) ([9b53409](https://github.com/blackbaud/skyux/commit/9b53409271b78e1091462578ee02c7b470a75832))
* **components/tabs:** use 'aria-owns' to satisfy accessibility rules for vertical tab and sectioned form components ([#815](https://github.com/blackbaud/skyux/issues/815)) ([e5e3ac7](https://github.com/blackbaud/skyux/commit/e5e3ac70aeee35a18b0f205a87d42f5fcfd0053d))
* **components/text-editor:** escape merge field attribute values ([#797](https://github.com/blackbaud/skyux/issues/797)) ([5632dbd](https://github.com/blackbaud/skyux/commit/5632dbdc87677ec53267928761b21e17ea4ad9e5))
* **components/text-editor:** toolbars are hidden when no items exist within the toolbars ([#676](https://github.com/blackbaud/skyux/issues/676)) ([#678](https://github.com/blackbaud/skyux/issues/678)) ([9711a84](https://github.com/blackbaud/skyux/commit/9711a842e8c3a5c6887adfdfceab6719001a4a1e))
* **components/theme:** add module names for SCSS variables ([#730](https://github.com/blackbaud/skyux/issues/730)) ([8a8ceb0](https://github.com/blackbaud/skyux/commit/8a8ceb0275dc5189a5c00b21412d8eb68174ed0b))
* **components/theme:** address missing files in the SCSS exports API ([#721](https://github.com/blackbaud/skyux/issues/721)) ([923fac0](https://github.com/blackbaud/skyux/commit/923fac043f474548971ba0b93d887a6c91de26cc))
* **components/theme:** remove variables exports from SCSS mixins ([#725](https://github.com/blackbaud/skyux/issues/725)) ([7153e95](https://github.com/blackbaud/skyux/commit/7153e9551144b7c1c258140c90f710c934daf8c5))
* **components/validation:** correct return type for static `url` valdation function when called with validation options ([#809](https://github.com/blackbaud/skyux/issues/809)) ([dc8b6e4](https://github.com/blackbaud/skyux/commit/dc8b6e4c703ecc899aaefb2cb32ca2cca3c497ca))
* **sdk/testing:** use default `axe-core` rules when running the `toBeAccessible` matcher ([#681](https://github.com/blackbaud/skyux/issues/681)) ([ed1b5bb](https://github.com/blackbaud/skyux/commit/ed1b5bba5a37f006bc25a09bd92f003501f848ea))
* adjust typescript exports and remove core-js imports ([#820](https://github.com/blackbaud/skyux/issues/820)) ([79c5989](https://github.com/blackbaud/skyux/commit/79c5989bc139a93f5c707cdf67ff6d4c06d2ca3a))
* adjust typescript imports to work on case sensitive filesystem ([#804](https://github.com/blackbaud/skyux/issues/804)) ([abec058](https://github.com/blackbaud/skyux/commit/abec0584c3c4afd0467eb9a501cfe6ed5025edbe))
* imports schematic on Windows ([#837](https://github.com/blackbaud/skyux/issues/837)) ([d610573](https://github.com/blackbaud/skyux/commit/d61057362b9b7d9b53e1b206cf4758fb3234c0bd))

### Deprecations

* **components/popovers:** deprecate `SkyDropdownComponent` `buttonType` icon class option ([#663](https://github.com/blackbaud/skyux/issues/663)) ([b8c1027](https://github.com/blackbaud/skyux/commit/b8c102782998a85f43f818e7e923be0ef786c1e6))
* **components/tabs:** deprecate `tabHeaderCount` and remove from code examples ([#714](https://github.com/blackbaud/skyux/issues/714)) ([f40696f](https://github.com/blackbaud/skyux/commit/f40696f078819c8d2e59337b238dd11569482236))

## [7.0.0-beta.19](https://github.com/blackbaud/skyux/compare/7.0.0-beta.18...7.0.0-beta.19) (2022-12-01)


### Features

* **components/lists:** sort and tabs dropdown style tweaks ([#851](https://github.com/blackbaud/skyux/issues/851)) ([d6c6a99](https://github.com/blackbaud/skyux/commit/d6c6a999299f935914523e8e2bf0e7fabc6143ec))


### Bug Fixes

* **components/lists:** adjust vertical alignment on repeater item drag controls ([#859](https://github.com/blackbaud/skyux/issues/859)) ([e1ed920](https://github.com/blackbaud/skyux/commit/e1ed9209f2a6fc906e0622210a8c79779da52410))

## [7.0.0-beta.18](https://github.com/blackbaud/skyux/compare/7.0.0-beta.17...7.0.0-beta.18) (2022-11-28)


### Features

* add support for Angular 14.2.11 ([#854](https://github.com/blackbaud/skyux/issues/854)) ([9277c58](https://github.com/blackbaud/skyux/commit/9277c58daebd9ec2c8f3a8a36d2cd77ac641e252))


### Bug Fixes

* **apps/code-examples:** fix data entry grid inline help example ([#853](https://github.com/blackbaud/skyux/issues/853)) ([0d55bf7](https://github.com/blackbaud/skyux/commit/0d55bf75720cee1f581c64ed9f2e207480ec793e))
* **components/forms:** revert accidental breaking change of the checkbox component's id property ([#852](https://github.com/blackbaud/skyux/issues/852)) ([#856](https://github.com/blackbaud/skyux/issues/856)) ([9d8a5df](https://github.com/blackbaud/skyux/commit/9d8a5dfdffa3cf5c87ac9fa74aac6b8bd0a66066))
* **components/layout:** add display: block to sky-box so spacing classes can be applied ([#846](https://github.com/blackbaud/skyux/issues/846)) ([2247099](https://github.com/blackbaud/skyux/commit/22470992507d658a5fadcebaef506fa0c28e408e))
* **components/layout:** help inline modern theme styles follow design guidelines ([#845](https://github.com/blackbaud/skyux/issues/845)) ([76869f1](https://github.com/blackbaud/skyux/commit/76869f1fcd9a47a50674784595382faeb59a092a))
* **components/lookup:** lookup control value accessor uses a copy of passed in arrays instead of using the original array directly ([#850](https://github.com/blackbaud/skyux/issues/850)) ([c0ebdab](https://github.com/blackbaud/skyux/commit/c0ebdab4d83719c82a9ce7f03c5d6327d15f49fd))
* **components/lookup:** lookup dropdown repositions when multiline tokens are changed ([#849](https://github.com/blackbaud/skyux/issues/849)) ([71c8caa](https://github.com/blackbaud/skyux/commit/71c8caada9a4758daef61f6ef23cccfb3cc04517))

## [6.25.3](https://github.com/blackbaud/skyux/compare/6.25.2...6.25.3) (2022-11-23)


### Bug Fixes

* **components/forms:** revert accidental breaking change of the checkbox component's id property ([#852](https://github.com/blackbaud/skyux/issues/852)) ([08bbcb8](https://github.com/blackbaud/skyux/commit/08bbcb81e6139ea9751bc0ba8aa041e3f0f77b3f))

## [7.0.0-beta.17](https://github.com/blackbaud/skyux/compare/7.0.0-beta.16...7.0.0-beta.17) (2022-11-17)


### Bug Fixes

* **components/ag-grid:** remove `const` from `enum SkyCellClass` ([#844](https://github.com/blackbaud/skyux/issues/844)) ([4dcfa1e](https://github.com/blackbaud/skyux/commit/4dcfa1ee57dc77dd148e9518a452cd846fbfdfc3))
* **components/packages:** remove package before installing it to prevent duplicates ([#839](https://github.com/blackbaud/skyux/issues/839)) ([89a990f](https://github.com/blackbaud/skyux/commit/89a990fb3d48edb0a70e5758d25dbd510b621fc1))

## [7.0.0-beta.16](https://github.com/blackbaud/skyux/compare/7.0.0-beta.15...7.0.0-beta.16) (2022-11-16)


### Bug Fixes

* imports schematic on Windows ([#837](https://github.com/blackbaud/skyux/issues/837)) ([d610573](https://github.com/blackbaud/skyux/commit/d61057362b9b7d9b53e1b206cf4758fb3234c0bd))

## [7.0.0-beta.15](https://github.com/blackbaud/skyux/compare/7.0.0-beta.14...7.0.0-beta.15) (2022-11-16)


### Features

* **components/popovers:** improve dropdown styling ([#818](https://github.com/blackbaud/skyux/issues/818)) ([da10e69](https://github.com/blackbaud/skyux/commit/da10e696d5b01d44df3f29d7b650d6f567703012))

## [7.0.0-beta.14](https://github.com/blackbaud/skyux/compare/7.0.0-beta.13...7.0.0-beta.14) (2022-11-15)


### Features

* **sdk/testing:** add support for `axe-core@^4.5.2` ([#822](https://github.com/blackbaud/skyux/issues/822)) ([095509a](https://github.com/blackbaud/skyux/commit/095509a86cb9b3b2c6542670d270c953993ab9ad))


### Bug Fixes

* adjust typescript exports and remove core-js imports ([#820](https://github.com/blackbaud/skyux/issues/820)) ([79c5989](https://github.com/blackbaud/skyux/commit/79c5989bc139a93f5c707cdf67ff6d4c06d2ca3a))
* **components/data-manager:** mark for check when isActive changes ([#810](https://github.com/blackbaud/skyux/issues/810)) ([cf72fec](https://github.com/blackbaud/skyux/commit/cf72fec594ad05fa27da7247fe9a5c34f40e1505))
* **components/errors:** set `ariaLabelledBy` for error modals to satisfy accessibility rules ([#819](https://github.com/blackbaud/skyux/issues/819)) ([ec7311a](https://github.com/blackbaud/skyux/commit/ec7311a76aebeedb02bcfdaefbff0e530368400f))
* **components/forms:** allow character count indicator and limit to be set in either order ([#826](https://github.com/blackbaud/skyux/issues/826)) ([9b013f9](https://github.com/blackbaud/skyux/commit/9b013f99fe105aa72df5b096e2cb276aac4e5abc))
* **components/tabs:** use 'aria-owns' to satisfy accessibility rules for vertical tab and sectioned form components ([#815](https://github.com/blackbaud/skyux/issues/815)) ([e5e3ac7](https://github.com/blackbaud/skyux/commit/e5e3ac70aeee35a18b0f205a87d42f5fcfd0053d))

## [7.0.0-beta.13](https://github.com/blackbaud/skyux/compare/7.0.0-beta.12...7.0.0-beta.13) (2022-11-10)


### Features

* **components/core:** add ability to provide a parent injector when constructing components via the `SkyDynamicComponentService` ([#793](https://github.com/blackbaud/skyux/issues/793)) ([5b3fefa](https://github.com/blackbaud/skyux/commit/5b3fefab6b84e7144c641f97fe6668c9f4cf4b29))


### Bug Fixes

* adjust typescript imports to work on case sensitive filesystem ([#804](https://github.com/blackbaud/skyux/issues/804)) ([abec058](https://github.com/blackbaud/skyux/commit/abec0584c3c4afd0467eb9a501cfe6ed5025edbe))
* **components/forms:** constrain input box textarea height to prevent text overlapping with label ([#796](https://github.com/blackbaud/skyux/issues/796)) ([502a2c2](https://github.com/blackbaud/skyux/commit/502a2c23ac07599dc667cb670f9649615c56de5d))
* **components/indicators:** use attribute binding on the tokens component to avoid duplicate 'role' values ([#803](https://github.com/blackbaud/skyux/issues/803)) ([a48e94d](https://github.com/blackbaud/skyux/commit/a48e94d3853c16edeece5d632f7c49cef573a532))
* **components/tabs:** address accessibility violations in tabset component ([#806](https://github.com/blackbaud/skyux/issues/806)) ([08ba3cf](https://github.com/blackbaud/skyux/commit/08ba3cfbe48321090600255c9b49c23822ef234d))
* **components/text-editor:** escape merge field attribute values ([#797](https://github.com/blackbaud/skyux/issues/797)) ([5632dbd](https://github.com/blackbaud/skyux/commit/5632dbdc87677ec53267928761b21e17ea4ad9e5))
* **components/validation:** correct return type for static `url` valdation function when called with validation options ([#809](https://github.com/blackbaud/skyux/issues/809)) ([dc8b6e4](https://github.com/blackbaud/skyux/commit/dc8b6e4c703ecc899aaefb2cb32ca2cca3c497ca))

## [7.0.0-beta.12](https://github.com/blackbaud/skyux/compare/7.0.0-beta.11...7.0.0-beta.12) (2022-11-07)


### ⚠ BREAKING CHANGES

* **components/ag-grid:** upgrade to [AG Grid 28](https://www.ag-grid.com/changelog/?fixVersion=28.0.0), which includes breaking changes

### Features

* **components/ag-grid:** upgrade to AG Grid 28 ([#617](https://github.com/blackbaud/skyux/issues/617)) ([2c1e2ad](https://github.com/blackbaud/skyux/commit/2c1e2adfc3546b630e9d124eeaf9e95d9c9aa4fa))

## [7.0.0-beta.11](https://github.com/blackbaud/skyux/compare/7.0.0-beta.10...7.0.0-beta.11) (2022-11-04)


### Features

* **components/ag-grid:** add inline help support using custom header components ([#787](https://github.com/blackbaud/skyux/issues/787)) ([809bac6](https://github.com/blackbaud/skyux/commit/809bac657cddcc5994ee140cd82910754baf8e3a))
* **components/lists:** show sort button caret on small screens ([#774](https://github.com/blackbaud/skyux/issues/774)) ([2be4513](https://github.com/blackbaud/skyux/commit/2be4513b5d142d05d20bae4e3c98888563ddd0b5))


### Bug Fixes

* **components/angular-tree-component:** replace aria-owns with adjustments to the tree node markup ([#758](https://github.com/blackbaud/skyux/issues/758)) ([beb0a21](https://github.com/blackbaud/skyux/commit/beb0a21608d59f71c3d7ade80398efd0a619570b))
* **components/forms:** allow toggle label to wrap ([#777](https://github.com/blackbaud/skyux/issues/777)) ([#789](https://github.com/blackbaud/skyux/issues/789)) ([1deaa9c](https://github.com/blackbaud/skyux/commit/1deaa9c0c0f700603d0f974b3b73196b9e18cf36))
* **components/indicators:** adjust help inline margin to 5 px ([#780](https://github.com/blackbaud/skyux/issues/780)) ([08f1487](https://github.com/blackbaud/skyux/commit/08f148708f3d860a8984bfd316ee234d25906f59))
* **components/layout:** remove bottom margin from description lists ([#767](https://github.com/blackbaud/skyux/issues/767)) ([ed9994b](https://github.com/blackbaud/skyux/commit/ed9994b74e95498e66af2968ccf50900209b7236))
* **components/modals:** remove leading and trailing whitespace from confirm elements when `preserveWhiteSpace` is `true` ([#786](https://github.com/blackbaud/skyux/issues/786)) ([b001bea](https://github.com/blackbaud/skyux/commit/b001bea5916afe66863ca49b6d11d5a949a3c590))

## [6.25.2](https://github.com/blackbaud/skyux/compare/6.25.1...6.25.2) (2022-11-04)

* **components/forms:** allow toggle label to wrap ([#777](https://github.com/blackbaud/skyux/issues/777)) ([a3ff4b7](https://github.com/blackbaud/skyux/commit/a3ff4b7102d3069936e6527fd94bc85155774c4b))

## [7.0.0-beta.10](https://github.com/blackbaud/skyux/compare/7.0.0-beta.9...7.0.0-beta.10) (2022-11-01)


### ⚠ BREAKING CHANGES

* **components/forms:** The radio component's `radioType` input was set to a type of `string`, but it really only accepts a handful of known string values. These values are represented by the new `SkyRadioType` string union. This might cause problems if you are setting the `radioType` input to a type of `string` in your consuming component's class.

### Features

* **components/autonumeric:** change autonumeric from a dependency to a peer dependency ([#741](https://github.com/blackbaud/skyux/issues/741)) ([b1e4706](https://github.com/blackbaud/skyux/commit/b1e47060e1f095c95b1753ce7a8248715c9f8618))
* **components/forms:** change radio component's `radioType` input property to be more strongly typed ([34e9332](https://github.com/blackbaud/skyux/commit/34e933208706bea063ef95de57568a9b3488e706))
* **sdk/testing:** change axe-core from a dependency to a peer dependency ([#746](https://github.com/blackbaud/skyux/issues/746)) ([bbef42a](https://github.com/blackbaud/skyux/commit/bbef42a2793ce8ac88e21a52e43a3ae41efa1e92))


### Bug Fixes

* **components/ag-grid:** remove aria-label from currency cell renderer ([#750](https://github.com/blackbaud/skyux/issues/750)) ([1343d3d](https://github.com/blackbaud/skyux/commit/1343d3d7efaa649f092e1d1d6bd551012178108b))
* **components/indicators:** use role 'grid' for tokens component ([#712](https://github.com/blackbaud/skyux/issues/712)) ([774eb3d](https://github.com/blackbaud/skyux/commit/774eb3dbd05469095da9197402e2507da0f8563c))
* **components/lists:** use 'grid' role for selectable repeaters ([#751](https://github.com/blackbaud/skyux/issues/751)) ([64a4c86](https://github.com/blackbaud/skyux/commit/64a4c863b5619d508195643c90d7be1254dbfd3a))
* **components/packages:** install `moment` only if `@skyux/datetime` is a dependency ([#743](https://github.com/blackbaud/skyux/issues/743)) ([11484e4](https://github.com/blackbaud/skyux/commit/11484e4040197cbb7c6d41ddb91d48eef7140599))

## [7.0.0-beta.9](https://github.com/blackbaud/skyux/compare/7.0.0-beta.8...7.0.0-beta.9) (2022-10-25)


### ⚠ BREAKING CHANGES

* **components/forms:** use `EventEmitter` for radio component outputs (#732)
* **components/errors:** Unit tests that expect this extra whitespace will need to be updated.

### Bug Fixes

* **components/errors:** remove extra whitespace around error description ([#733](https://github.com/blackbaud/skyux/issues/733)) ([3644555](https://github.com/blackbaud/skyux/commit/364455589141d5233d57939bfac1204058a16ce7))
* **components/forms:** use `EventEmitter` for radio component outputs ([#732](https://github.com/blackbaud/skyux/issues/732)) ([0b717db](https://github.com/blackbaud/skyux/commit/0b717dba0441c3c94c31aaa3cb46e8af286fea86))
* **components/layout:** allow strict templates to use `backToTop` directive without square brackets ([#737](https://github.com/blackbaud/skyux/issues/737)) ([9f3e890](https://github.com/blackbaud/skyux/commit/9f3e890fc7a2950cc332345bc2cc04a85243dbaa))
* **components/packages:** recognize leading tilde and relative paths when fixing SCSS imports ([#735](https://github.com/blackbaud/skyux/issues/735)) ([30e9817](https://github.com/blackbaud/skyux/commit/30e9817e8a7fe0344f26f1c2206df158e8c72cfa))

## [7.0.0-beta.8](https://github.com/blackbaud/skyux/compare/7.0.0-beta.7...7.0.0-beta.8) (2022-10-24)


### Bug Fixes

* **components/packages:** add compat stylesheet to angular.json only if needed ([#728](https://github.com/blackbaud/skyux/issues/728)) ([c7ac8d1](https://github.com/blackbaud/skyux/commit/c7ac8d1880536702d00ca7283c57979595306310))
* **components/theme:** add module names for SCSS variables ([#730](https://github.com/blackbaud/skyux/issues/730)) ([8a8ceb0](https://github.com/blackbaud/skyux/commit/8a8ceb0275dc5189a5c00b21412d8eb68174ed0b))

## [7.0.0-beta.7](https://github.com/blackbaud/skyux/compare/7.0.0-beta.6...7.0.0-beta.7) (2022-10-24)


### Bug Fixes

* **components/packages:** add compat stylesheet to project source roots ([#726](https://github.com/blackbaud/skyux/issues/726)) ([68393f4](https://github.com/blackbaud/skyux/commit/68393f43dca19fa91376149707f26032d9b74cac))
* **components/theme:** remove variables exports from SCSS mixins ([#725](https://github.com/blackbaud/skyux/issues/725)) ([7153e95](https://github.com/blackbaud/skyux/commit/7153e9551144b7c1c258140c90f710c934daf8c5))

## [7.0.0-beta.6](https://github.com/blackbaud/skyux/compare/7.0.0-beta.5...7.0.0-beta.6) (2022-10-21)


### Bug Fixes

* **components/forms:** set radio group 'aria-owns' to satisfy accessibility rules ([#671](https://github.com/blackbaud/skyux/issues/671)) ([32f1e1e](https://github.com/blackbaud/skyux/commit/32f1e1e2731e1ba5260d3ebe159a37370f950aa2))
* **components/theme:** address missing files in the SCSS exports API ([#721](https://github.com/blackbaud/skyux/issues/721)) ([923fac0](https://github.com/blackbaud/skyux/commit/923fac043f474548971ba0b93d887a6c91de26cc))


### Deprecations

* **components/tabs:** deprecate `tabHeaderCount` and remove from code examples ([#714](https://github.com/blackbaud/skyux/issues/714)) ([f40696f](https://github.com/blackbaud/skyux/commit/f40696f078819c8d2e59337b238dd11569482236))

## [6.25.1](https://github.com/blackbaud/skyux/compare/6.25.0...6.25.1) (2022-10-20)


### Bug Fixes

* **components/lookup:** search icon is placed within input when not using an input box or the show more functionality ([#701](https://github.com/blackbaud/skyux/issues/701)) ([98e62f8](https://github.com/blackbaud/skyux/commit/98e62f869552e8acc281b400bceeca907b27bf32))
* **components/lookup:** set `aria-expanded` to true on the autocomplete component when the dropdown is open ([#544](https://github.com/blackbaud/skyux/issues/544)) ([#702](https://github.com/blackbaud/skyux/issues/702)) ([b1219ad](https://github.com/blackbaud/skyux/commit/b1219adeb1fd4208213e7fd93748f32098ab6245))

## [7.0.0-beta.5](https://github.com/blackbaud/skyux/compare/7.0.0-beta.4...7.0.0-beta.5) (2022-10-20)


### Features

* **components/forms:** support status indicator errors for input box ([#633](https://github.com/blackbaud/skyux/issues/633)) ([#695](https://github.com/blackbaud/skyux/issues/695)) ([7d15414](https://github.com/blackbaud/skyux/commit/7d15414f4d5bdae50b5352d6d73354642376bdc2))
* update page and split view components to support docking content to the available viewport ([#688](https://github.com/blackbaud/skyux/issues/688)) ([158b262](https://github.com/blackbaud/skyux/commit/158b2627db4ab6a14a1d4e049a29b50280d36ec3))


### Bug Fixes

* **components/angular-tree-component:** set 'aria-owns' to address a11y violation ([#666](https://github.com/blackbaud/skyux/issues/666)) ([cab7dae](https://github.com/blackbaud/skyux/commit/cab7dae2fcbb3eb9ce4a0efe9793995aedd52ddd))
* **components/indicators:** set wait component role to 'progressbar' ([#655](https://github.com/blackbaud/skyux/issues/655)) ([7612e6b](https://github.com/blackbaud/skyux/commit/7612e6ba917746539dac4aff039ca29940630fb3))
* **components/inline-form:** remove inline form race condition ([#670](https://github.com/blackbaud/skyux/issues/670)) ([bfcb7fd](https://github.com/blackbaud/skyux/commit/bfcb7fd7fbec01d8eb93ccad0001732b227fb775))
* **components/lookup:** remove ARIA label from non-functional search icon ([#654](https://github.com/blackbaud/skyux/issues/654)) ([0225d2c](https://github.com/blackbaud/skyux/commit/0225d2cf24135eca63b4e22c9cc07f14b93fcfe0))
* **components/lookup:** search icon is placed within input when not using an input box or the show more functionality ([#701](https://github.com/blackbaud/skyux/issues/701)) ([#704](https://github.com/blackbaud/skyux/issues/704)) ([ef2862a](https://github.com/blackbaud/skyux/commit/ef2862afc2a85bb682da3ba5b6edf0ae233fad3e))
* **components/tabs:** fix a11y violations for wizard and vertical tabs ([#651](https://github.com/blackbaud/skyux/issues/651)) ([9b53409](https://github.com/blackbaud/skyux/commit/9b53409271b78e1091462578ee02c7b470a75832))

## [7.0.0-beta.4](https://github.com/blackbaud/skyux/compare/7.0.0-beta.3...7.0.0-beta.4) (2022-10-17)


### ⚠ BREAKING CHANGES

* **components/modals:** `dynamicComponentService` is now a required parameter of `SkyModalService`. To address this change, provide the `dynamicComponentService` wherever you are constructing the `SkyModalService` or any mocks extending it  for unit testing.

### Features

* **components/modals:** make `dynamicComponentService` required in `SkyModalService` constructor ([#674](https://github.com/blackbaud/skyux/issues/674)) ([c7c60f2](https://github.com/blackbaud/skyux/commit/c7c60f273c8bb988bcd7908282ba623723e861e0))


### Bug Fixes

* **components/forms:** use a label instead of a button as the wrapper ([#687](https://github.com/blackbaud/skyux/issues/687)) ([f2f2039](https://github.com/blackbaud/skyux/commit/f2f2039c9da142d01c5b0f3444616209cb17a15c))
* **components/packages:** remove forward slash to compat stylesheet in angular.json ([#696](https://github.com/blackbaud/skyux/issues/696)) ([5b7eb4b](https://github.com/blackbaud/skyux/commit/5b7eb4b5d4bae82847ac6607241558cbdd4c2d39))
* **sdk/testing:** use default `axe-core` rules when running the `toBeAccessible` matcher ([#681](https://github.com/blackbaud/skyux/issues/681)) ([ed1b5bb](https://github.com/blackbaud/skyux/commit/ed1b5bba5a37f006bc25a09bd92f003501f848ea))


### Deprecations

* **components/popovers:** deprecate `SkyDropdownComponent` `buttonType` icon class option ([#663](https://github.com/blackbaud/skyux/issues/663)) ([b8c1027](https://github.com/blackbaud/skyux/commit/b8c102782998a85f43f818e7e923be0ef786c1e6))

## [7.0.0-beta.3](https://github.com/blackbaud/skyux/compare/7.0.0-beta.2...7.0.0-beta.3) (2022-10-14)


### ⚠ BREAKING CHANGES

* **components/indicators:** This change removes support for `alertType` on the alert component being an unaccepted string. To address this change, change the `alertType` to an accepted `SkyIndicatorTypeIcon` or remove it to use the default `alertType` of `'warning'`.
* **components/forms:** The `SkyFileDrop` and `SkyFileAttachment` components' `validateFn` input type was updated to receive a `SkyFileType` parameter and return a string or undefined. To address this, ensure all `validateFn` inputs have the correct parameter and return types.
* **components/config:** The config params `get` function was updated to accurately reflect that it may return undefined. To address this change, account for a possible undefined value wherever you are using the `get` function.
* **components/modals:** `SkyModalConfigurationInterface.providers` accepts an array of `StaticProvider`s instead of any value.
* **components/modals:** `SkyConfirmButton`'s `styleType` will only accept predefined strings of type `SkyConfirmButtonStyleType`. To address this, ensure `styleType` is only being set to a supported value.
* **components/modals:** The `SkyConfirmButton` component is intended for internal use only and is removed from the exported API. To address this, remove any usages of the `SkyConfirmButton` component.

### Features

* **components/angular-tree-component:** add inline help support for angular tree component ([#659](https://github.com/blackbaud/skyux/issues/659)) ([3fbabf2](https://github.com/blackbaud/skyux/commit/3fbabf28cb406a220aa4d7dbfe282b8a81e6365a))
* **components/config:** add more specific typing to config params function return types ([#668](https://github.com/blackbaud/skyux/issues/668)) ([102cd0a](https://github.com/blackbaud/skyux/commit/102cd0a97a5b64c78e469b462fe1f59601e44557))
* **components/forms:** update file attachment validateFn inputs to more specific type ([#669](https://github.com/blackbaud/skyux/issues/669)) ([95b7ab5](https://github.com/blackbaud/skyux/commit/95b7ab59f6352a591dcff17da5d76c3e9c4d3325))
* **components/indicators:** change `alertType` to `SkyIndicatorIconType` ([#683](https://github.com/blackbaud/skyux/issues/683)) ([9081186](https://github.com/blackbaud/skyux/commit/90811866e56e772f95422db308ed7caf801cfac0))
* **components/indicators:** remove bottom margin from alert component ([#648](https://github.com/blackbaud/skyux/issues/648)) ([5bd8762](https://github.com/blackbaud/skyux/commit/5bd87621ba412cebb38285b6e9ece256e07bbe6b))
* **components/lookup:** deprecate search inputs ([#647](https://github.com/blackbaud/skyux/issues/647)) ([74396bb](https://github.com/blackbaud/skyux/commit/74396bb18906e82e86fa920276c8f709bd5b0143))
* **components/modals:** improve `SkyModalConfigurationInterface.providers` type ([#665](https://github.com/blackbaud/skyux/issues/665)) ([a65dae0](https://github.com/blackbaud/skyux/commit/a65dae0642b45764fed92d9671e2830e0f1cc24e))
* **components/modals:** remove 'string' from `SkyConfirmButton`'s `styleType` type ([#664](https://github.com/blackbaud/skyux/issues/664)) ([8fda84e](https://github.com/blackbaud/skyux/commit/8fda84ebf9afa68e0c436578dbb6177f6cc7bfdd))
* **components/modals:** remove public export of confirm button ([#656](https://github.com/blackbaud/skyux/issues/656)) ([f465207](https://github.com/blackbaud/skyux/commit/f46520739ebf874d759efa372a809d19cee3afb6))
* **components/tabs:** add descriptive aria label to tab buttons ([#586](https://github.com/blackbaud/skyux/issues/586)) ([#660](https://github.com/blackbaud/skyux/issues/660)) ([9a01d54](https://github.com/blackbaud/skyux/commit/9a01d549d498a9616d16aae4e3334b878372da3e))
* **components/toast:** improve toast service `openComponent` `component` param type ([#667](https://github.com/blackbaud/skyux/issues/667)) ([8ffa182](https://github.com/blackbaud/skyux/commit/8ffa182538269488b561fda377dc677927f0e227))


### Bug Fixes

* **components/lookup:** modern search clickbox takes up entire input box ([#677](https://github.com/blackbaud/skyux/issues/677)) ([#679](https://github.com/blackbaud/skyux/issues/679)) ([2b70b38](https://github.com/blackbaud/skyux/commit/2b70b383a69bbe0c7028e0fdfaeb129d0c6fb1fa))
* **components/text-editor:** toolbars are hidden when no items exist within the toolbars ([#676](https://github.com/blackbaud/skyux/issues/676)) ([#678](https://github.com/blackbaud/skyux/issues/678)) ([9711a84](https://github.com/blackbaud/skyux/commit/9711a842e8c3a5c6887adfdfceab6719001a4a1e))

## [6.25.0](https://github.com/blackbaud/skyux/compare/6.24.0...6.25.0) (2022-10-13)


### Features

* **components/forms:** support status indicator errors for input box ([#633](https://github.com/blackbaud/skyux/issues/633)) ([7648638](https://github.com/blackbaud/skyux/commit/764863802c3e4d18212dbd86fe390e14c3df0fb2))


### Bug Fixes

* **components/lookup:** modern search clickbox takes up entire input box ([#677](https://github.com/blackbaud/skyux/issues/677)) ([85330ed](https://github.com/blackbaud/skyux/commit/85330ed879054cd8967d9a075589ea601775509f))
* **components/text-editor:** toolbars are hidden when no items exist within the toolbars ([#676](https://github.com/blackbaud/skyux/issues/676)) ([b2ba8de](https://github.com/blackbaud/skyux/commit/b2ba8de9952306c576bd04b066b70626cb756eee))

## [6.24.0](https://github.com/blackbaud/skyux/compare/6.23.3...6.24.0) (2022-10-10)


### Features

* **components/angular-tree-component:** add inline help support for angular tree component ([#631](https://github.com/blackbaud/skyux/issues/631)) ([8674852](https://github.com/blackbaud/skyux/commit/86748522fc65f59830850303ed1839368e0e3317))
* **components/tabs:** add descriptive aria label to tab buttons ([#586](https://github.com/blackbaud/skyux/issues/586)) ([f827ca0](https://github.com/blackbaud/skyux/commit/f827ca0cde063303fa525b4c01510ba8abe663d8))

## [7.0.0-beta.2](https://github.com/blackbaud/skyux/compare/7.0.0-beta.1...7.0.0-beta.2) (2022-10-07)


### ⚠ BREAKING CHANGES

* **components/tabs:** This change removes support for not using a finish navigation button with the previous and next wizard navigation buttons. To address this change, remove other save or finish buttons and use the `sky-tabset-nav-button` of type `finish` instead.
* **components/datetime:** The 'SkyFuzzyDatepickerInputDirective' included a nonfunctional input 'skyFuzzyDatepickerInput' to support backward compatibility. The input can be removed from consumer templates without loss of functionality.
* **components/forms:** This change updates the `SkyCheckboxChange` type to be an interface instead of a class. To address this, remove any instances of instantiating the `SkyCheckboxChange` class and instead create an object that uses the interface type.
* **components/layout:** This change removes the `SkyFluidGridGutterSize` enum and the numerical options (0, 1, 2) from `SkyFluidGridGutterSizeType`. To address this, only use the strings 'small', 'medium', and 'large' for  the fluid grid component's `gutterSize` property, and use `SkyFluidGridGutterSizeType` for Typescript typing.
* **components/indicators:** This change updates the types accepted by the key info component's layout property. To address this change, only pass 'horizontal' or 'vertical' to the property, and use the type `SkyKeyInfoLayoutType` if typing variables.

### Features

* **components/datetime:** make 'moment' a peer dependency ([#615](https://github.com/blackbaud/skyux/issues/615)) ([9bb61f9](https://github.com/blackbaud/skyux/commit/9bb61f92acdb976d39fc3bc9fc179d63d0ef6ae7))
* **components/forms:** change `SkyCheckboxChange` type to an interface ([#597](https://github.com/blackbaud/skyux/issues/597)) ([2c3c1e9](https://github.com/blackbaud/skyux/commit/2c3c1e9643c7008f91aad6138aa7649aa095aa97))
* **components/indicators:** remove support for key info layout string type ([#587](https://github.com/blackbaud/skyux/issues/587)) ([ffac254](https://github.com/blackbaud/skyux/commit/ffac254c75e600f044147a6ed5946eafee75e8c9))
* **components/indicators:** update inline help emitter type to void ([#584](https://github.com/blackbaud/skyux/issues/584)) ([878b6de](https://github.com/blackbaud/skyux/commit/878b6ded9c2c2d967af751e52a64d1ce2a1be741))
* **components/layout:** remove deprecated fluid grid gutter size options ([#585](https://github.com/blackbaud/skyux/issues/585)) ([338771d](https://github.com/blackbaud/skyux/commit/338771d3d43d96c057aa0957fc8a401d1a761ac9))
* **components/modals:** add inline-help support for modals ([#598](https://github.com/blackbaud/skyux/issues/598)) ([92b49c9](https://github.com/blackbaud/skyux/commit/92b49c9e1e084e70ed1b03fad2683cc51fc3f265))
* **components/progress-indicator:** add inline-help support for progress indicator ([#599](https://github.com/blackbaud/skyux/issues/599)) ([ac3ec1f](https://github.com/blackbaud/skyux/commit/ac3ec1f4c2c2a3c0483b503b253cd7e8460ba72f))
* **components/tabs:** remove support for not using a finish nav button ([#618](https://github.com/blackbaud/skyux/issues/618)) ([cdd8a8f](https://github.com/blackbaud/skyux/commit/cdd8a8f4a58bb072bf93553d5f97509c4882e644))


### Bug Fixes

* **components/datetime:** remove nonfunctional 'skyFuzzyDatepickerInput' input from fuzzy date ([#591](https://github.com/blackbaud/skyux/issues/591)) ([b86e0ae](https://github.com/blackbaud/skyux/commit/b86e0aea90565d4f4e0c84041b1c02db15c53bbd))
* **components/layout:** animate text expand consistently when the expansion state changes ([#592](https://github.com/blackbaud/skyux/issues/592)) ([9e468f5](https://github.com/blackbaud/skyux/commit/9e468f5833b5bccfc35a3e50f2d25ec47359a31c))
* **components/layout:** animate text expand repeater consistently when the expansion state changes ([#602](https://github.com/blackbaud/skyux/issues/602)) ([62ddece](https://github.com/blackbaud/skyux/commit/62ddece3009240be335b8b9f37fd9d85d915cb12))
* **components/modals:** set modal content tabindex to make scrollable area focusable ([#619](https://github.com/blackbaud/skyux/issues/619)) ([#625](https://github.com/blackbaud/skyux/issues/625)) ([ec2bc10](https://github.com/blackbaud/skyux/commit/ec2bc10aa3869c2a9aebdcb2c70c22710482099d))
* **components/modals:** unsubscribe from preset button observable once the buttons have been emitted ([#640](https://github.com/blackbaud/skyux/issues/640)) ([a8a87ff](https://github.com/blackbaud/skyux/commit/a8a87ff8e0eeed44a73f4260d8998291b2ef8fa3))
* **components/pages:** update needs-attention to match box design ([#582](https://github.com/blackbaud/skyux/issues/582)) ([#611](https://github.com/blackbaud/skyux/issues/611)) ([f1619a7](https://github.com/blackbaud/skyux/commit/f1619a7df407243614fd35396ca9576fd6b6de45))
* **components/phone-field:** validate new area codes as valid ([#634](https://github.com/blackbaud/skyux/issues/634)) ([#637](https://github.com/blackbaud/skyux/issues/637)) ([636143d](https://github.com/blackbaud/skyux/commit/636143d65e03021f6eac98baeba04244eb2bf150))

## [6.23.3](https://github.com/blackbaud/skyux/compare/6.23.2...6.23.3) (2022-10-06)


### Bug Fixes

* **components/phone-field:** validate new area codes as valid ([#634](https://github.com/blackbaud/skyux/issues/634)) ([deb20ae](https://github.com/blackbaud/skyux/commit/deb20ae5b41918bc35a383ebf585621a8b1a5dd4))

## [6.23.2](https://github.com/blackbaud/skyux/compare/6.23.1...6.23.2) (2022-10-04)


### Bug Fixes

* **components/modals:** set modal content tabindex to make scrollable area focusable ([#619](https://github.com/blackbaud/skyux/issues/619)) ([d71c467](https://github.com/blackbaud/skyux/commit/d71c46778cb7aaed64aa9ae4b190a410f5ecf437))

## [6.23.1](https://github.com/blackbaud/skyux/compare/6.23.0...6.23.1) (2022-10-03)


### Bug Fixes

* **components/pages:** update needs-attention to match box design ([#582](https://github.com/blackbaud/skyux/issues/582)) ([8ad0ada](https://github.com/blackbaud/skyux/commit/8ad0ada69aa01f4e9cfcbd62929a47eb573cef58))

## [6.23.0](https://github.com/blackbaud/skyux/compare/6.22.0...6.23.0) (2022-09-28)


### Features

* **components/modals:** add inline-help support for modals ([#565](https://github.com/blackbaud/skyux/issues/565)) ([f41e411](https://github.com/blackbaud/skyux/commit/f41e4111716c9d240db4ee7d1318a94ac6c97112))
* **components/progress-indicator:** add inline-help support for progress indicator component ([#566](https://github.com/blackbaud/skyux/issues/566)) ([2df708e](https://github.com/blackbaud/skyux/commit/2df708e08dc22395ee2b9e1b33de78d46375628d))

## [7.0.0-beta.1](https://github.com/blackbaud/skyux/compare/7.0.0-beta.0...7.0.0-beta.1) (2022-09-27)


### Features

* **components/tabs:** wizard keyboard nav and roles ([#558](https://github.com/blackbaud/skyux/issues/558)) ([49c7872](https://github.com/blackbaud/skyux/commit/49c7872239f9bacbc52839ab1d5d59b342186597))
* **components/tiles:** add inline help support for tile dashboard ([#563](https://github.com/blackbaud/skyux/issues/563)) ([#567](https://github.com/blackbaud/skyux/issues/567)) ([2377a7f](https://github.com/blackbaud/skyux/commit/2377a7f9ecf5af8616a4b5fee5da9bcd14c6d73d))


### Bug Fixes

* **components/ag-grid:** option to show horizontal scrollbar at top when using trackpad ([#552](https://github.com/blackbaud/skyux/issues/552)) ([#578](https://github.com/blackbaud/skyux/issues/578)) ([1f2d314](https://github.com/blackbaud/skyux/commit/1f2d31425158002940f5379db35d23e9c45463d6))
* **components/lookup:** set `aria-expanded` to true on the autocomplete component when the dropdown is open ([#544](https://github.com/blackbaud/skyux/issues/544)) ([1aa059d](https://github.com/blackbaud/skyux/commit/1aa059d5892ce4a3f7da206ac353e18fb71f0614))

## [6.22.0](https://github.com/blackbaud/skyux/compare/6.21.0...6.22.0) (2022-09-27)


### Features

* **components/tabs:** wizard keyboard nav and roles ([#558](https://github.com/blackbaud/skyux/issues/558)) ([#561](https://github.com/blackbaud/skyux/issues/561)) ([d0db9a9](https://github.com/blackbaud/skyux/commit/d0db9a9754be7e8b609b29ceadf1c0dc61108abe))
* **components/tiles:** add inline help support for tile dashboard ([#563](https://github.com/blackbaud/skyux/issues/563)) ([5e9afad](https://github.com/blackbaud/skyux/commit/5e9afade9ba1e542fefc83f473c057ac1057e89f))


### Bug Fixes

* **components/ag-grid:** option to show horizontal scrollbar at top when using trackpad ([#552](https://github.com/blackbaud/skyux/issues/552)) ([2f75827](https://github.com/blackbaud/skyux/commit/2f75827fc7fe8966583f30b5f44eae990956beac))

## [7.0.0-beta.0](https://github.com/blackbaud/skyux/compare/6.21.0...7.0.0-beta.0) (2022-09-22)


### ⚠ BREAKING CHANGES

* add support for Angular 14 (#539)

### Features

* add support for Angular 14 ([#539](https://github.com/blackbaud/skyux/issues/539)) ([bc28ca0](https://github.com/blackbaud/skyux/commit/bc28ca0df0183146f92482c396409d0369ae4532))

## [6.21.0](https://github.com/blackbaud/skyux/compare/6.20.0...6.21.0) (2022-09-20)


### Features

* **components/layout:** add inline help support for box ([#504](https://github.com/blackbaud/skyux/issues/504)) ([460ff73](https://github.com/blackbaud/skyux/commit/460ff7389659d9329385debc0151f59c3cccaf83))
* **components/pages:** add option for click event from needs attention items ([#496](https://github.com/blackbaud/skyux/issues/496)) ([4c33198](https://github.com/blackbaud/skyux/commit/4c33198f34b8b19350cf3deb3f869fb6544f5616))


### Bug Fixes

* **components/config:** revert accidental breaking change resulting from the `SkyAppRuntimeConfigParams.get` method's return type ([#534](https://github.com/blackbaud/skyux/issues/534)) ([6784e67](https://github.com/blackbaud/skyux/commit/6784e67f68e9ba7df83f2a7c8342acd3a50fb6b4))

## [6.20.0](https://github.com/blackbaud/skyux/compare/6.19.0...6.20.0) (2022-09-16)


### Features

* **components/modals:** confirm test harness ([#510](https://github.com/blackbaud/skyux/issues/510)) ([3b373e9](https://github.com/blackbaud/skyux/commit/3b373e9a6733c392846ac030c10537cdd287d962))
* **components/text-editor:** add inline help example for text editor ([#502](https://github.com/blackbaud/skyux/issues/502)) ([476daca](https://github.com/blackbaud/skyux/commit/476dacafa0269f645f5b7cd546b4c065707b816b))


### Bug Fixes

* **components/lookup:** rename harness filters `textContent` property to `text` to satisfy conventions ([#526](https://github.com/blackbaud/skyux/issues/526)) ([8f1b8f5](https://github.com/blackbaud/skyux/commit/8f1b8f55dce5ed094e34e3d75364d3c6f584b620))

## [6.19.0](https://github.com/blackbaud/skyux/compare/6.18.0...6.19.0) (2022-09-14)


### Features

* **components/indicators:** add key info component harness ([#498](https://github.com/blackbaud/skyux/issues/498)) ([4ba11a0](https://github.com/blackbaud/skyux/commit/4ba11a050ad09e762f718cc613ffb55bfdb686ff))
* **components/indicators:** update alert test harness with accessibility functions ([#500](https://github.com/blackbaud/skyux/issues/500)) ([ee7c8bf](https://github.com/blackbaud/skyux/commit/ee7c8bf424b3542674cfbeb2a145a4e88bd86cba))


### Deprecations

* **components/modals:** deprecate confirm autofocus ([#507](https://github.com/blackbaud/skyux/issues/507)) ([67a0fa9](https://github.com/blackbaud/skyux/commit/67a0fa92f6a185e2976fd63330fc0694510c0964))

## [6.18.0](https://github.com/blackbaud/skyux/compare/6.17.1...6.18.0) (2022-09-08)


### Features

* **components/indicators:** add harness for interacting with label components in tests ([#489](https://github.com/blackbaud/skyux/issues/489)) ([9edd8b7](https://github.com/blackbaud/skyux/commit/9edd8b7954d3d6dc23a50b6de7181a772576c887))


### Bug Fixes

* **components/lookup:** set z-index on lookup tokens inside input box ([#493](https://github.com/blackbaud/skyux/issues/493)) ([bd09496](https://github.com/blackbaud/skyux/commit/bd09496af82a1800f5a694839fa0d30593f1b42b))
* **components/theme:** replaced link glyph and added attach icon ([#494](https://github.com/blackbaud/skyux/issues/494)) ([885f011](https://github.com/blackbaud/skyux/commit/885f011cdd30997262746f5696f006f12806dc32))

## [6.17.1](https://github.com/blackbaud/skyux/compare/6.17.0...6.17.1) (2022-09-06)


### Bug Fixes

* **components/data-manager:** update activeView on data view config updates ([#480](https://github.com/blackbaud/skyux/issues/480)) ([90177b5](https://github.com/blackbaud/skyux/commit/90177b5171d69291ab0c8987062c11e6f984fb6b))
* **components/modals:** hide non modal elements from screen readers ([#397](https://github.com/blackbaud/skyux/issues/397)) ([6e2a171](https://github.com/blackbaud/skyux/commit/6e2a17156766a4d08585b0fb6b62ead5efee11c6))

## [6.17.0](https://github.com/blackbaud/skyux/compare/6.16.0...6.17.0) (2022-09-02)


### Features

* **components/indicators:** add accessibility description inputs to alert ([#474](https://github.com/blackbaud/skyux/issues/474)) ([81d5166](https://github.com/blackbaud/skyux/commit/81d5166dcc89807b1e651bd0f47316750d90ebb2))
* **components/tabs:** tabset wizard finish nav button ([#454](https://github.com/blackbaud/skyux/issues/454)) ([735312f](https://github.com/blackbaud/skyux/commit/735312ff0e86226db757d9e1938f43f7a90af0b4))


### Bug Fixes

* **components/indicators:** only escape highlight directive search text once ([#464](https://github.com/blackbaud/skyux/issues/464)) ([1e5741b](https://github.com/blackbaud/skyux/commit/1e5741bd45fa19631e39f50550d77b7b170db354))
* **components/progress-indicator:** fix spacing on wizard buttons in modern theme ([#465](https://github.com/blackbaud/skyux/issues/465)) ([f36b243](https://github.com/blackbaud/skyux/commit/f36b2433630dc12a63fe0f66cabafe33b85c5500))

## [6.16.0](https://github.com/blackbaud/skyux/compare/6.15.0...6.16.0) (2022-08-30)


### Features

* **components/indicators:** label accessibility updates ([#409](https://github.com/blackbaud/skyux/issues/409)) ([4c2c878](https://github.com/blackbaud/skyux/commit/4c2c8789f1e77f822bc1fac07f5787aa3fc194bf))
* **components/theme:** add CSS custom properties for spacing ([#453](https://github.com/blackbaud/skyux/issues/453)) ([60389bd](https://github.com/blackbaud/skyux/commit/60389bd0ffef143a7f29391a4be580c92c7cc4fb))


### Bug Fixes

* **components/indicators:** alert harness filters interface is now exported ([#456](https://github.com/blackbaud/skyux/issues/456)) ([1b653aa](https://github.com/blackbaud/skyux/commit/1b653aa74672f09cb0d6427d7cad4f76ffc1a282))

## [6.15.0](https://github.com/blackbaud/skyux/compare/6.14.0...6.15.0) (2022-08-26)

### Features

- **components/lookup:** add harness for interacting with search components in tests ([#431](https://github.com/blackbaud/skyux/issues/431)) ([385f97b](https://github.com/blackbaud/skyux/commit/385f97b478f1aecc0f0c86b1120144a68e1c3d22))
- **components/lookup:** add lookup testing harness ([#364](https://github.com/blackbaud/skyux/issues/364)) ([ec23a51](https://github.com/blackbaud/skyux/commit/ec23a518470a9e2e53bbf05d5d5ec3b268840ed6))

### Bug Fixes

- **components/ag-grid:** top scroll not visible ([#415](https://github.com/blackbaud/skyux/issues/415)) ([6fd28d5](https://github.com/blackbaud/skyux/commit/6fd28d57fcbf6106656f00d3089d7c75c5415676))
- **components/datetime:** use input event to mark picker as dirty ([#438](https://github.com/blackbaud/skyux/issues/438)) ([8d69ff1](https://github.com/blackbaud/skyux/commit/8d69ff1da74353e80fafc41d83f68f647fe7a08b))
- **components/indicators:** label and status indicator show icons when default states are being used ([#410](https://github.com/blackbaud/skyux/issues/410)) ([b3233b7](https://github.com/blackbaud/skyux/commit/b3233b7d1a2d65807d0e2ac3687f64e9dbc182fa))
- **components/layout:** fix 'TemplateRef<any>' is not assignable to type 'TemplateRef<never>' ([#450](https://github.com/blackbaud/skyux/issues/450)) ([fb7d8fd](https://github.com/blackbaud/skyux/commit/fb7d8fd1bd282baa7c5576550b53751714348b12))
- **components/lookup:** show more modal infinite scroll respects only show selected checkbox ([#427](https://github.com/blackbaud/skyux/issues/427)) ([4d47aaf](https://github.com/blackbaud/skyux/commit/4d47aafd1846aa2e7813ed8b8def5a4335868b8b))
- **components/pages:** action hub allow callback on needs attention items ([#386](https://github.com/blackbaud/skyux/issues/386)) ([c6cbe16](https://github.com/blackbaud/skyux/commit/c6cbe16983ad69d7f36c3aa596959a15f00fcfd5))
- **components/toast:** toast shows icon when default state is being used ([#426](https://github.com/blackbaud/skyux/issues/426)) ([b46dbfc](https://github.com/blackbaud/skyux/commit/b46dbfccbcf2e55d5921be9e8ac262c8d8bb2c77))
- **sdk/e2e-schematics:** support Windows ([#430](https://github.com/blackbaud/skyux/issues/430)) ([473b643](https://github.com/blackbaud/skyux/commit/473b6431ffb7beb34aaf571502d11e40499ff6a6))

## [6.14.0](https://github.com/blackbaud/skyux/compare/6.13.0...6.14.0) (2022-08-23)

### Features

- **components/forms:** add harness to interact with checkbox components in tests ([#428](https://github.com/blackbaud/skyux/issues/428)) ([cf67022](https://github.com/blackbaud/skyux/commit/cf67022ab1e54b452bf51ca6c1c5c4c432d20b02))
- **components/indicators:** add harness for interacting with alert components in tests ([#422](https://github.com/blackbaud/skyux/issues/422)) ([37acc5e](https://github.com/blackbaud/skyux/commit/37acc5e21d769e8cbda41a9ce89af346ab8cd16a))
- **components/indicators:** add harness for interacting with token components in tests ([#417](https://github.com/blackbaud/skyux/issues/417)) ([33fd786](https://github.com/blackbaud/skyux/commit/33fd786fcb77518e4c5d099032eae7c04f4b1249))
- **components/lists:** add harness for interacting with infinite scroll components in tests ([#421](https://github.com/blackbaud/skyux/issues/421)) ([4970a20](https://github.com/blackbaud/skyux/commit/4970a2069bf404be05f766bb536319cfed29bd53))
- **components/lists:** add harness for interacting with repeater components in tests ([#429](https://github.com/blackbaud/skyux/issues/429)) ([c7b6b3e](https://github.com/blackbaud/skyux/commit/c7b6b3ec7065317408b917b83123754936e5875a))
- **components/lookup:** add harness for interacting with autocomplete components in tests ([#413](https://github.com/blackbaud/skyux/issues/413)) ([be233a5](https://github.com/blackbaud/skyux/commit/be233a58818a630100b0ba9c538bb8a7a8060dfa))

### Bug Fixes

- **components/modals:** close all modals before removing host element ([#424](https://github.com/blackbaud/skyux/issues/424)) ([43f360c](https://github.com/blackbaud/skyux/commit/43f360c16da2f63f3f13c6229c3f6cc6d3ea9010))

## [6.13.0](https://github.com/blackbaud/skyux/compare/6.12.0...6.13.0) (2022-08-18)

### Features

- **components/core:** add `SkyIdService` to generate unique IDs for HTML elements ([#395](https://github.com/blackbaud/skyux/issues/395)) ([e7e48dc](https://github.com/blackbaud/skyux/commit/e7e48dcea700395c88ecc9a3b70ac4b399bd7a9d))
- **components/core:** add overlay harness for interacting with overlay components in tests ([#398](https://github.com/blackbaud/skyux/issues/398)) ([c96f6d7](https://github.com/blackbaud/skyux/commit/c96f6d7ca8aad57696d416bd5305a1204c827eb2))
- **components/forms:** add input box harness for interacting with input box components in tests ([#399](https://github.com/blackbaud/skyux/issues/399)) ([ed377a1](https://github.com/blackbaud/skyux/commit/ed377a166a991f080da0be9ded6fc65098c44ae8))

### Bug Fixes

- **components/lookup:** add context to searches ([#381](https://github.com/blackbaud/skyux/issues/381)) ([0d02f73](https://github.com/blackbaud/skyux/commit/0d02f73cb977912d8beb1ea623db09c814edea9e))
- **components/lookup:** async show more modal toolbars now correctly stick to the top of the modal content ([#408](https://github.com/blackbaud/skyux/issues/408)) ([2ccc8ec](https://github.com/blackbaud/skyux/commit/2ccc8ecf56a146b545a3b633c64ddcc16ae485e5))

## [6.12.0](https://github.com/blackbaud/skyux/compare/6.11.2...6.12.0) (2022-08-15)

### Features

- **components/tabs:** update modern theme styling for tabset wizard ([#382](https://github.com/blackbaud/skyux/issues/382)) ([e9d8ee8](https://github.com/blackbaud/skyux/commit/e9d8ee85e7b04cf767ff909dff3233ffc72169dc))

### Bug Fixes

- **components/forms:** move toggle switch label inside button for improved accessibility ([#387](https://github.com/blackbaud/skyux/issues/387)) ([17013ed](https://github.com/blackbaud/skyux/commit/17013ed7db9e01db297ce32e3d1b956c6d421904))
- **components/lookup:** require `idProperty` for async search ([#299](https://github.com/blackbaud/skyux/issues/299)) ([93e33be](https://github.com/blackbaud/skyux/commit/93e33be9841eeee1ca3b4be087ba15967b9fa571))
- **components/modals:** add teardown functionality to modal host component ([#389](https://github.com/blackbaud/skyux/issues/389)) ([14469aa](https://github.com/blackbaud/skyux/commit/14469aa94ad53a6e96726b60001685036ae44e3b))

### [6.11.2](https://github.com/blackbaud/skyux/compare/6.11.1...6.11.2) (2022-08-09)

### Bug Fixes

- **components/modals:** modal content popovers correctly position above the modal footer ([#385](https://github.com/blackbaud/skyux/issues/385)) ([5ae11b7](https://github.com/blackbaud/skyux/commit/5ae11b7709834acac13003e206e4f8d9178ce974))

### [6.11.1](https://github.com/blackbaud/skyux/compare/6.11.0...6.11.1) (2022-08-08)

### Bug Fixes

- **components/forms:** radio buttons disabled states update independently from the wrapping radio group disabled state ([#384](https://github.com/blackbaud/skyux/issues/384)) ([5e870a6](https://github.com/blackbaud/skyux/commit/5e870a63eca0154de1d1e5cced9b5d182c37d832))

## [6.11.0](https://github.com/blackbaud/skyux/compare/6.10.0...6.11.0) (2022-08-08)

### Features

- **components/forms:** add inline help support for file attachment ([#372](https://github.com/blackbaud/skyux/issues/372)) ([a9693e8](https://github.com/blackbaud/skyux/commit/a9693e839dc7228a9dcbab8ebf42482edd90470f))

### Bug Fixes

- **components/indicators:** sky-wait restore focus when wait closes ([#377](https://github.com/blackbaud/skyux/issues/377)) ([b5c05b2](https://github.com/blackbaud/skyux/commit/b5c05b22f9dae3c6dc1d83fa14896e2447c35905))
- **components/lists:** repeater inline form uses form role ([#380](https://github.com/blackbaud/skyux/issues/380)) ([6d95e79](https://github.com/blackbaud/skyux/commit/6d95e797847f4df123ed16b5189db0b0f9224b29))

## [6.10.0](https://github.com/blackbaud/skyux/compare/6.9.0...6.10.0) (2022-08-03)

### Features

- **components/ag-grid:** opt-in top horizontal scrollbar in ag-grid ([#374](https://github.com/blackbaud/skyux/issues/374)) ([ea51e4e](https://github.com/blackbaud/skyux/commit/ea51e4ebded825333b5cd0023661a7ffe05034db))
- **components/forms:** add inline help support for toggle switch component ([#361](https://github.com/blackbaud/skyux/issues/361)) ([52dfc70](https://github.com/blackbaud/skyux/commit/52dfc70ef71de3079a5f436973a63ba54860e83c))
- **sdk/testing:** add SkyBy.dataSkyId() to make it easier to match data-sky-id ([#332](https://github.com/blackbaud/skyux/issues/332)) ([a61ff53](https://github.com/blackbaud/skyux/commit/a61ff531fd11c85b0eb8a5f24a3bdb3cb485b0f9))

### Bug Fixes

- **components/core:** viewkeeper now properly unsubscribes from watching for scrollable host changes when destroyed ([#376](https://github.com/blackbaud/skyux/issues/376)) ([3badc27](https://github.com/blackbaud/skyux/commit/3badc270bcc185adf4013b7714d3203e9a59c2bf))
- **components/forms:** toggle switch labels now include the `for` attribute ([#371](https://github.com/blackbaud/skyux/issues/371)) ([17c9933](https://github.com/blackbaud/skyux/commit/17c9933c11ab3ff35010c067de232ac1a26f0e8f))

## [6.9.0](https://github.com/blackbaud/skyux/compare/6.8.0...6.9.0) (2022-07-27)

### Features

- **components/forms:** add inline help support for checkbox component ([#354](https://github.com/blackbaud/skyux/issues/354)) ([49d2d3e](https://github.com/blackbaud/skyux/commit/49d2d3e2c8482eaf5f07e65a54c823f415c5ea02))
- **components/forms:** add inline help support for radio component ([#355](https://github.com/blackbaud/skyux/issues/355)) ([6e0146c](https://github.com/blackbaud/skyux/commit/6e0146c786bed7a23cc629bb022f6e554fc2a9a2))
- **components/indicators:** update icons and moment dependencies ([#359](https://github.com/blackbaud/skyux/issues/359)) ([8578e81](https://github.com/blackbaud/skyux/commit/8578e810fc090a3e48908717c1f024fa915e69de)), closes [#34](https://github.com/blackbaud/skyux/issues/34) [#35](https://github.com/blackbaud/skyux/issues/35) [#33](https://github.com/blackbaud/skyux/issues/33)

### Bug Fixes

- **components/forms:** form controls on radio groups now properly disable radio buttons on initialization and do not mark the form as dirty on programmatic changes ([#356](https://github.com/blackbaud/skyux/issues/356)) ([34eeb4b](https://github.com/blackbaud/skyux/commit/34eeb4b25c2ffd3b17065db04658f609f51bbcac))
- **components/indicators:** update icons cdn link ([#360](https://github.com/blackbaud/skyux/issues/360)) ([4c42599](https://github.com/blackbaud/skyux/commit/4c425996daede636b7c5100378c7c82aa0e2e70a))
- **components/modals:** viewkept toolbars now style correctly at the top of modern theme modals ([#347](https://github.com/blackbaud/skyux/issues/347)) ([1e570dd](https://github.com/blackbaud/skyux/commit/1e570dd02a11594d04f905ed817c67a97455ca91))

## [6.8.0](https://github.com/blackbaud/skyux/compare/6.7.0...6.8.0) (2022-07-22)

### Features

- **components/indicators:** add inline help support for key info component ([#346](https://github.com/blackbaud/skyux/issues/346)) ([748add9](https://github.com/blackbaud/skyux/commit/748add9c235eb41ed3e90ee6d082eaa32b365dbf))

### Bug Fixes

- **components/data-manager:** fix column picker once-ability and disable & warn when no columns selected ([#349](https://github.com/blackbaud/skyux/issues/349)) ([c49e4f5](https://github.com/blackbaud/skyux/commit/c49e4f50faa637caf39336489c6c9ca3a369c661))
- **components/forms:** prevent overlapping text after toggle switch label ([#344](https://github.com/blackbaud/skyux/issues/344)) ([5821fa5](https://github.com/blackbaud/skyux/commit/5821fa56522a6ae053f52b749db618971134e34e))
- **components/tabs:** fix color of text on modern theme tabsets ([#345](https://github.com/blackbaud/skyux/issues/345)) ([74a5e28](https://github.com/blackbaud/skyux/commit/74a5e289ef9e7bcbc0e511bdb4443851acad40f5))

## [6.7.0](https://github.com/blackbaud/skyux/compare/6.6.0...6.7.0) (2022-07-18)

### Features

- **components/pages:** support action hub settings ([#342](https://github.com/blackbaud/skyux/issues/342)) ([edad4e0](https://github.com/blackbaud/skyux/commit/edad4e054383ecd6c7a0967d8c463234b45da152))

### Bug Fixes

- **components/core:** add timestamp to generated IDs to avoid browser autocomplete collisions across sessions ([#339](https://github.com/blackbaud/skyux/issues/339)) ([4de1127](https://github.com/blackbaud/skyux/commit/4de112756deb64ec9bc53a010b6ea6e1b06d817c))
- **components/datetime:** datepicker handles reactive forms which are disabled during initialization ([#320](https://github.com/blackbaud/skyux/issues/320)) ([679793f](https://github.com/blackbaud/skyux/commit/679793fb23e9303a1dcf06f65f812d23c6c82add))
- **components/lookup:** show more modal toolbars now correctly stick to the top of the modal content ([#343](https://github.com/blackbaud/skyux/issues/343)) ([144a1eb](https://github.com/blackbaud/skyux/commit/144a1eb97b8a6dc381e0b1cf3b9b59308144e52d))

## [6.6.0](https://github.com/blackbaud/skyux/compare/6.5.0...6.6.0) (2022-07-08)

### Features

- **components/datetime:** convert eight digit user-entered input to a date for the datepicker component based on the specified date format ([#334](https://github.com/blackbaud/skyux/issues/334)) ([bfde6c8](https://github.com/blackbaud/skyux/commit/bfde6c823c93a87fa42603d9a49692dadc2f3bb5))

### Bug Fixes

- **components/ag-grid:** center the no-rows overlay ([#336](https://github.com/blackbaud/skyux/issues/336)) ([c67332a](https://github.com/blackbaud/skyux/commit/c67332aa14297db164d05df2040d77406aba8f0e))
- **components/layout:** keep box component's control button placement static when there is no header ([#338](https://github.com/blackbaud/skyux/issues/338)) ([89740be](https://github.com/blackbaud/skyux/commit/89740be0b19e41a0e9d5c08d64164a27aac8a839))

### Deprecations

- **components/layout:** `SkyErrorModalService` is deprecated; use a standard modal with an error component instead ([#328](https://github.com/blackbaud/skyux/issues/328)) ([abb1617](https://github.com/blackbaud/skyux/commit/abb1617d00534d40c6d7579c223dcbb90d3bc52e))

## [6.5.0](https://github.com/blackbaud/skyux/compare/6.4.0...6.5.0) (2022-07-07)

### Features

- **components/theme:** add CSS custom properties for color ([#321](https://github.com/blackbaud/skyux/issues/321)) ([c4802d6](https://github.com/blackbaud/skyux/commit/c4802d6f075a99713982b88f2c9fba8ece6833ba))
- **sdk/testing:** provide actual inner text to resource matchers messages that didn't have it ([#323](https://github.com/blackbaud/skyux/issues/323)) ([abbc6b2](https://github.com/blackbaud/skyux/commit/abbc6b2d5a4d5e13fcff386466bbb81ae5c0282a))

### Bug Fixes

- **components/core:** add timestamp to generated IDs ([#327](https://github.com/blackbaud/skyux/issues/327)) ([bef0548](https://github.com/blackbaud/skyux/commit/bef054829f08a1fcd1a7fb9de9e064a731117c83))
- **components/datetime:** timepicker does not error if all lifecycle hooks do not run prior to destruction ([#324](https://github.com/blackbaud/skyux/issues/324)) ([6deab51](https://github.com/blackbaud/skyux/commit/6deab51e3002df57f2a4431b167d3a510997c0d6))
- **components/theme:** modify margin-bottom styles in Default Visual Style ([#325](https://github.com/blackbaud/skyux/issues/325)) ([d217c75](https://github.com/blackbaud/skyux/commit/d217c7504e67def986b109abeb664bab63c61025))
- **components/theme:** modify margin-right style in Default Visual Style ([#329](https://github.com/blackbaud/skyux/issues/329)) ([e5eb943](https://github.com/blackbaud/skyux/commit/e5eb943feb02b98d93d472b22fc2df278165d69e))
- **components/theme:** use deemphasized text style for sky-font-data-label in Default Visual Style ([#317](https://github.com/blackbaud/skyux/issues/317)) ([3e0d2f4](https://github.com/blackbaud/skyux/commit/3e0d2f460b4a201e11b5986f2170340913d67d51))

## [6.4.0](https://github.com/blackbaud/skyux/compare/6.3.3...6.4.0) (2022-07-05)

### Features

- **components/indicators:** add support for `.sky-control-help` to status indicator ([#312](https://github.com/blackbaud/skyux/issues/312)) ([14bab9d](https://github.com/blackbaud/skyux/commit/14bab9d4665b76915db4f8f38f76682e18b13e11))
- **components/layout:** add support for `.sky-control-help` to description list term ([#319](https://github.com/blackbaud/skyux/issues/319)) ([c68af16](https://github.com/blackbaud/skyux/commit/c68af160c95398cb423eed5b1688a09a156c89bc))

### Bug Fixes

- **components/theme:** use 6px border radius for sky-rounded-corners in Modern Visual Style ([#313](https://github.com/blackbaud/skyux/issues/313)) ([197c3ac](https://github.com/blackbaud/skyux/commit/197c3ac2314d7fb7df9e83737a991db54fb8867c))

### [6.3.3](https://github.com/blackbaud/skyux/compare/6.3.2...6.3.3) (2022-06-24)

### Bug Fixes

- **components/layout:** delay action button height update during init ([#301](https://github.com/blackbaud/skyux/issues/301)) ([d012684](https://github.com/blackbaud/skyux/commit/d0126845c37035691d39f75387935d98e69bbd22))

### [6.3.2](https://github.com/blackbaud/skyux/compare/6.3.1...6.3.2) (2022-06-21)

### Bug Fixes

- **components/ag-grid:** show border when in edit mode ([#294](https://github.com/blackbaud/skyux/issues/294)) ([#295](https://github.com/blackbaud/skyux/issues/295)) ([49fcdfb](https://github.com/blackbaud/skyux/commit/49fcdfb6affedb45dd554e876a1ea61956097d11))
- **components/theme:** inline links and anchor tags display the correct visual styles in modern theme ([#283](https://github.com/blackbaud/skyux/issues/283)) ([#291](https://github.com/blackbaud/skyux/issues/291)) ([96211f5](https://github.com/blackbaud/skyux/commit/96211f52a867a8e89be6018e69177eef1fed7528))
- use large modal size ([#300](https://github.com/blackbaud/skyux/issues/300)) ([#302](https://github.com/blackbaud/skyux/issues/302)) ([5ef6421](https://github.com/blackbaud/skyux/commit/5ef6421313ab08466662b741453af021735b8a03))

### [5.11.2](https://github.com/blackbaud/skyux/compare/5.11.1...5.11.2) (2022-06-21)

### Bug Fixes

- **components/ag-grid:** show border when in edit mode ([#294](https://github.com/blackbaud/skyux/issues/294)) ([7be4106](https://github.com/blackbaud/skyux/commit/7be4106dcf24ad9c35a42cc6f8f9e563c56bcda5))
- **components/theme:** inline links and anchor tags display the correct visual styles in modern theme ([#283](https://github.com/blackbaud/skyux/issues/283)) ([5615c6a](https://github.com/blackbaud/skyux/commit/5615c6aa36107807534277ad1e1f166a63265d9d))
- use large modal size ([#300](https://github.com/blackbaud/skyux/issues/300)) ([761a29f](https://github.com/blackbaud/skyux/commit/761a29fd7710bdb6e7f2bf60a13a3deb7b0cdcb7))
- vulnerabilities remediation ([#292](https://github.com/blackbaud/skyux/issues/292)) ([ffe176b](https://github.com/blackbaud/skyux/commit/ffe176bd5f010620a18064e14392b83094d1accc))

### [6.3.1](https://github.com/blackbaud/skyux/compare/6.3.0...6.3.1) (2022-06-14)

### Bug Fixes

- **components/layout:** hide action button with inaccessible skyhref ([#282](https://github.com/blackbaud/skyux/issues/282)) ([41a1a06](https://github.com/blackbaud/skyux/commit/41a1a064a7394dd45ed36392b39886271b2e5441))

## [6.3.0](https://github.com/blackbaud/skyux/compare/6.2.3...6.3.0) (2022-06-09)

### Features

- **components/ag-grid:** editors follow AG Grid keyboard editing standards ([#274](https://github.com/blackbaud/skyux/issues/274)) ([#284](https://github.com/blackbaud/skyux/issues/284)) ([230aab6](https://github.com/blackbaud/skyux/commit/230aab603904f9c89b7ac85f5c5ff0f72554d05c))

### [5.11.1](https://github.com/blackbaud/skyux/compare/5.11.0...5.11.1) (2022-06-09)

## [5.11.0](https://github.com/blackbaud/skyux/compare/5.10.0...5.11.0) (2022-06-09)

### Features

- **components/ag-grid:** editors follow AG Grid keyboard editing standards ([#274](https://github.com/blackbaud/skyux/issues/274)) ([c785479](https://github.com/blackbaud/skyux/commit/c7854794b3bb0a52a5dd87de28d8470e95d05d39))

### Bug Fixes

- **components/ag-grid:** use functions instead of expressions ([ab89456](https://github.com/blackbaud/skyux/commit/ab8945624958b57ae185280a1308faf8c923f870))

### [6.2.3](https://github.com/blackbaud/skyux/compare/6.2.2...6.2.3) (2022-06-08)

### Bug Fixes

- **components/ag-grid:** use functions instead of expressions ([#281](https://github.com/blackbaud/skyux/issues/281)) ([c39dd21](https://github.com/blackbaud/skyux/commit/c39dd21389257d2be7b127f66c6eb704e94a3ca7))

### [6.2.2](https://github.com/blackbaud/skyux/compare/6.2.1...6.2.2) (2022-06-07)

### Bug Fixes

- **components/packages:** fix ng add schematic to set correct versions of packages ([#280](https://github.com/blackbaud/skyux/issues/280)) ([7d57125](https://github.com/blackbaud/skyux/commit/7d5712581b0ab0e11522ce6cc7eab60e4391e773))

### [6.2.1](https://github.com/blackbaud/skyux/compare/6.2.0...6.2.1) (2022-06-07)

### Bug Fixes

- **components/packages:** fix the `ng add` schematic to install essential SKY UX packages ([#279](https://github.com/blackbaud/skyux/issues/279)) ([3bf13ad](https://github.com/blackbaud/skyux/commit/3bf13ad57a2f63e386428298cde7cb61c3de1e8c))

## [6.2.0](https://github.com/blackbaud/skyux/compare/6.1.0...6.2.0) (2022-06-06)

### Features

- **components/config:** add `csp` property to `SkyuxConfigHost` ([#273](https://github.com/blackbaud/skyux/issues/273)) ([c5b5ede](https://github.com/blackbaud/skyux/commit/c5b5edeffa53bbbd042b5d9c39173c4da2fa29a7))

### Bug Fixes

- **components/forms:** add radio button fixture to public API ([#275](https://github.com/blackbaud/skyux/issues/275)) ([6f3299c](https://github.com/blackbaud/skyux/commit/6f3299c8746903d3f9398bec8d59af07708542bd))

## [6.1.0](https://github.com/blackbaud/skyux/compare/6.0.2...6.1.0) (2022-05-23)

### Features

- **components/validation:** create v2 ruleset for URL validation ([#201](https://github.com/blackbaud/skyux/issues/201)) ([#269](https://github.com/blackbaud/skyux/issues/269)) ([e656eb5](https://github.com/blackbaud/skyux/commit/e656eb57ee49ca91b616d86a7092323705d49fd4))

### Bug Fixes

- **components/action-bars:** persist focus on summary action bar chevrons after animations ([#264](https://github.com/blackbaud/skyux/issues/264)) ([#268](https://github.com/blackbaud/skyux/issues/268)) ([9ba805f](https://github.com/blackbaud/skyux/commit/9ba805f588ff45305a44dfe0fecb26b6ecd6eec4))
- **components/datetime:** update `moment` to version `2.29.3` ([#265](https://github.com/blackbaud/skyux/issues/265)) ([#266](https://github.com/blackbaud/skyux/issues/266)) ([b28d825](https://github.com/blackbaud/skyux/commit/b28d825edbcdc7acc0ec94f31a5290d57397a088))

## [5.10.0](https://github.com/blackbaud/skyux/compare/5.9.7...5.10.0) (2022-05-23)

### Features

- **components/validation:** create v2 ruleset for URL validation ([#201](https://github.com/blackbaud/skyux/issues/201)) ([7eff2a3](https://github.com/blackbaud/skyux/commit/7eff2a3da8662e74b7db84df506953ed54439f48))

### Bug Fixes

- **components/action-bars:** persist focus on summary action bar chevrons after animations ([#264](https://github.com/blackbaud/skyux/issues/264)) ([8473a91](https://github.com/blackbaud/skyux/commit/8473a91638ac25a0436d11328900e5735ac645a5))
- **components/datetime:** update `moment` to version `2.29.3` ([#265](https://github.com/blackbaud/skyux/issues/265)) ([af4e806](https://github.com/blackbaud/skyux/commit/af4e8062cfa5ed49b74d3f588cf1bd4e23ba76f6))

### [6.0.2](https://github.com/blackbaud/skyux/compare/6.0.1...6.0.2) (2022-05-17)

### Bug Fixes

- **components/lists:** repeater a11y improvements for aria role and keyboard interaction ([#241](https://github.com/blackbaud/skyux/issues/241)) ([#256](https://github.com/blackbaud/skyux/issues/256)) ([87dd809](https://github.com/blackbaud/skyux/commit/87dd809a0c71ea1b4e68ef58d8a6edc9d27a4aef))
- **components/lookup:** show more modal opens when triggered from a results dropdown ([#257](https://github.com/blackbaud/skyux/issues/257)) ([#258](https://github.com/blackbaud/skyux/issues/258)) ([b202eac](https://github.com/blackbaud/skyux/commit/b202eaccca1be6723d9688418374274659c50a82))

### [5.9.7](https://github.com/blackbaud/skyux/compare/5.9.6...5.9.7) (2022-05-17)

### Bug Fixes

- **components/lists:** repeater a11y improvements for aria role and keyboard interaction ([#241](https://github.com/blackbaud/skyux/issues/241)) ([0e78bf8](https://github.com/blackbaud/skyux/commit/0e78bf83b10898dfa3d1e830add718607a27e76d))
- **components/lookup:** show more modal opens when triggered from a results dropdown ([#257](https://github.com/blackbaud/skyux/issues/257)) ([0afb8d9](https://github.com/blackbaud/skyux/commit/0afb8d9c89774e4d8e1432b02da53947919ca0d0))

### [6.0.1](https://github.com/blackbaud/skyux/compare/6.0.0...6.0.1) (2022-05-13)

### Bug Fixes

- **components/ag-grid:** data manager not persisting column order ([#244](https://github.com/blackbaud/skyux/issues/244)) ([#245](https://github.com/blackbaud/skyux/issues/245)) ([a681791](https://github.com/blackbaud/skyux/commit/a681791911e194fea55a0324df96b36650ef255a))
- **components/modals:** resize observable media query service ([#252](https://github.com/blackbaud/skyux/issues/252)) ([#253](https://github.com/blackbaud/skyux/issues/253)) ([20b0b41](https://github.com/blackbaud/skyux/commit/20b0b41470276b037af3478fab17fb870e01b56a))
- **components/packages:** add `src/assets` to existing Prettier ignore files ([#248](https://github.com/blackbaud/skyux/issues/248)) ([98f0f94](https://github.com/blackbaud/skyux/commit/98f0f9463e4a791e8fd77bb78e9bb1fc394c62c9))
- **components/tabs:** use padding instead of margin when styling sectioned form content sections ([#238](https://github.com/blackbaud/skyux/issues/238)) ([#250](https://github.com/blackbaud/skyux/issues/250)) ([2233cba](https://github.com/blackbaud/skyux/commit/2233cba46f69917311acf963352aefafb255401d))
- **sdk/prettier-schematics:** include `.angular/cache` and `src/assets` in Prettier's ignore file ([#247](https://github.com/blackbaud/skyux/issues/247)) ([0c8b3b2](https://github.com/blackbaud/skyux/commit/0c8b3b2425ad46046b767ed65645afb7b0b4e277))

### [5.9.6](https://github.com/blackbaud/skyux/compare/5.9.5...5.9.6) (2022-05-13)

### Bug Fixes

- **components/ag-grid:** data manager not persisting column order ([#244](https://github.com/blackbaud/skyux/issues/244)) ([251c65b](https://github.com/blackbaud/skyux/commit/251c65b8c9eb10644ba8d1fe528be48c772daab7))
- **components/modals:** resize observable media query service ([#252](https://github.com/blackbaud/skyux/issues/252)) ([7a22d4e](https://github.com/blackbaud/skyux/commit/7a22d4e4f74e9d3f5a943488092fd399b5588482))
- **components/tabs:** use padding instead of margin when styling sectioned form content sections ([#238](https://github.com/blackbaud/skyux/issues/238)) ([7c06f58](https://github.com/blackbaud/skyux/commit/7c06f584d7e34f848bee8211229cd5fd86797dd1))

## [6.0.0](https://github.com/blackbaud/skyux/compare/6.0.0-beta.11...6.0.0) (2022-05-09)

### [5.9.5](https://github.com/blackbaud/skyux/compare/5.9.4...5.9.5) (2022-05-09)

### Bug Fixes

- **components/lookup:** reset single select autocomplete when the input is blurred while under the minimum search text length ([#234](https://github.com/blackbaud/skyux/issues/234)) ([05907ec](https://github.com/blackbaud/skyux/commit/05907ec4d1a7c5f11abc01f62c3c955d7b8ca88f))

## [6.0.0-beta.11](https://github.com/blackbaud/skyux/compare/6.0.0-beta.10...6.0.0-beta.11) (2022-05-09)

### Features

- **components/packages:** add '.angular/cache' to .prettierignore ([#233](https://github.com/blackbaud/skyux/issues/233)) ([83481a2](https://github.com/blackbaud/skyux/commit/83481a2e742c49f6ab0c852b5fa2a9265135bdb2))

### Bug Fixes

- **components/core:** convert `SkyNumericOptions` from a class to an interface ([#232](https://github.com/blackbaud/skyux/issues/232)) ([8400516](https://github.com/blackbaud/skyux/commit/8400516628977f0ae573861a4d47ce0cf9048345))
- **components/lookup:** reset single select autocomplete when the input is blurred while under the minimum search text length ([#234](https://github.com/blackbaud/skyux/issues/234)) ([#236](https://github.com/blackbaud/skyux/issues/236)) ([270c118](https://github.com/blackbaud/skyux/commit/270c118c891111a53304f69da7e61bf4cd305730))

## [6.0.0-beta.10](https://github.com/blackbaud/skyux/compare/6.0.0-beta.9...6.0.0-beta.10) (2022-05-04)

### Features

- **components/packages:** add `update` schematic to ensure SKY UX stylesheets are configured for all projects ([#226](https://github.com/blackbaud/skyux/issues/226)) ([88c0316](https://github.com/blackbaud/skyux/commit/88c0316883141a163c4aa1af2198e9fdff636f64))

### Bug Fixes

- assume `SkyThemeService` is optional for `SkyFileAttachmentComponent`, `SkySelectionBoxGridComponent`, `SkyDescriptionListDescriptionComponent`, and `SkyModalScrollShadowDirective` ([#214](https://github.com/blackbaud/skyux/issues/214)) ([#216](https://github.com/blackbaud/skyux/issues/216)) ([b83e26f](https://github.com/blackbaud/skyux/commit/b83e26f55fe6cc8b671268a2c824068046108d35))

### Deprecations

- **components/core:** `NumericOptions` is deprecated; use `SkyNumericOptions` instead ([#217](https://github.com/blackbaud/skyux/issues/217)) ([cd3b8c0](https://github.com/blackbaud/skyux/commit/cd3b8c0f9b700cac276d496688bac3bc6f8b3500))
- **components/layout:** `SkyCardComponent` is deprecated; use a different container from the content container guidelines instead ([#221](https://github.com/blackbaud/skyux/issues/221)) ([b965e76](https://github.com/blackbaud/skyux/commit/b965e76009829b1ac5df6c34fe55d844fd83e068))
- **components/layout:** `SkyPageSummaryComponent` is deprecated; use a page template or different technique to summarize page content instead ([#222](https://github.com/blackbaud/skyux/issues/222)) ([0bac652](https://github.com/blackbaud/skyux/commit/0bac652a50528aae078bf96863742f046621d82e))

### [5.9.4](https://github.com/blackbaud/skyux/compare/5.9.3...5.9.4) (2022-05-03)

### Bug Fixes

- assume `SkyThemeService` is optional for `SkyFileAttachmentComponent`, `SkySelectionBoxGridComponent`, `SkyDescriptionListDescriptionComponent`, and `SkyModalScrollShadowDirective` ([#214](https://github.com/blackbaud/skyux/issues/214)) ([1ffe3d7](https://github.com/blackbaud/skyux/commit/1ffe3d7b2b6999eed547c3f0d5bc33760afccd5a))

## [6.0.0-beta.9](https://github.com/blackbaud/skyux/compare/6.0.0-beta.8...6.0.0-beta.9) (2022-05-02)

### Bug Fixes

- **components/core:** add null checks to core adapter focusing methods ([#209](https://github.com/blackbaud/skyux/issues/209)) ([#210](https://github.com/blackbaud/skyux/issues/210)) ([3175ce5](https://github.com/blackbaud/skyux/commit/3175ce5c86e61333788443b7455bbdea844b3d4c))

### [5.9.3](https://github.com/blackbaud/skyux/compare/5.9.2...5.9.3) (2022-05-02)

### Bug Fixes

- **components/core:** add null checks to core adapter focusing methods ([#209](https://github.com/blackbaud/skyux/issues/209)) ([d0846d4](https://github.com/blackbaud/skyux/commit/d0846d46d478cc2e23f26fa397f4808162807b79))

## [6.0.0-beta.8](https://github.com/blackbaud/skyux/compare/6.0.0-beta.7...6.0.0-beta.8) (2022-04-28)

### ⚠ BREAKING CHANGES

- **components/datetime:** Datepicker numeric input is now translated to a date in the current month if the
  input is within the current month's number of days. Numeric input outside of the current month's
  number of days is now treated as invalid and is not converted to a `Date` object.

### Features

- **components/datetime:** convert a user-entered digit into a date for the datepicker component ([#179](https://github.com/blackbaud/skyux/issues/179)) ([70705e1](https://github.com/blackbaud/skyux/commit/70705e123c2ead823e4e6d0f44928563a346b184))
- **components/pages:** add recently accessed service support ([#183](https://github.com/blackbaud/skyux/issues/183)) ([#188](https://github.com/blackbaud/skyux/issues/188)) ([948bb4e](https://github.com/blackbaud/skyux/commit/948bb4e03419ce514216e26ed5cbe53575e49e3b))

### Bug Fixes

- **components/a11y:** skip link button shows proper localized strings ([#197](https://github.com/blackbaud/skyux/issues/197)) ([003a4b3](https://github.com/blackbaud/skyux/commit/003a4b30ecf630868e986e043df4e6baee013c18))
- **components/ag-grid:** support virtual columns with data manager ([#191](https://github.com/blackbaud/skyux/issues/191)) ([#192](https://github.com/blackbaud/skyux/issues/192)) ([9b2c465](https://github.com/blackbaud/skyux/commit/9b2c465b972f90efe76c153e1ac12c838485d3d6))
- **components/core:** scrollable host only notifies of an undefined host if a different host was previously found ([#193](https://github.com/blackbaud/skyux/issues/193)) ([#199](https://github.com/blackbaud/skyux/issues/199)) ([bc38293](https://github.com/blackbaud/skyux/commit/bc38293ef9f9c9c4657ec7da186983486fe0b6e2))
- **components/datetime:** add `SkyDateRange`, `SkyDateRangeCalculatorGetValueFunction`, and `SkyDateRangeCalculatorValidateFunction` to exports API ([#186](https://github.com/blackbaud/skyux/issues/186)) ([3b3b655](https://github.com/blackbaud/skyux/commit/3b3b655959a2d2574033287997325dd9e0a73941))
- **components/flyout:** revert breaking change to `SkyFlyoutService` injectors ([#185](https://github.com/blackbaud/skyux/issues/185)) ([a8ad883](https://github.com/blackbaud/skyux/commit/a8ad883849303aa3a07dfb4349a8415948972a55))
- **components/popovers:** popovers placed above or below target should not be assigned a vertical alignment ([#177](https://github.com/blackbaud/skyux/issues/177)) ([#200](https://github.com/blackbaud/skyux/issues/200)) ([2d26e0a](https://github.com/blackbaud/skyux/commit/2d26e0a19e2255b165f029addb523083c14cfcf6))

### [5.9.2](https://github.com/blackbaud/skyux/compare/5.9.1...5.9.2) (2022-04-28)

### Bug Fixes

- **components/a11y:** skip link button shows proper localized strings ([#190](https://github.com/blackbaud/skyux/issues/190)) ([2067ca5](https://github.com/blackbaud/skyux/commit/2067ca5b8695c8f1d981696dcadafbaa029d69b5))
- **components/core:** scrollable host only notifies of an undefined host if a different host was previously found ([#193](https://github.com/blackbaud/skyux/issues/193)) ([e8fb0fd](https://github.com/blackbaud/skyux/commit/e8fb0fdaa279d4269c8a854bebbe9187b22e92dc))
- **components/popovers:** popovers placed above or below target should not be assigned a vertical alignment ([#177](https://github.com/blackbaud/skyux/issues/177)) ([5295b30](https://github.com/blackbaud/skyux/commit/5295b308454f8a6abbcd2a6c042881a42ab32da1))

### [5.9.1](https://github.com/blackbaud/skyux/compare/5.9.0...5.9.1) (2022-04-27)

### Bug Fixes

- **components/ag-grid:** support virtual columns with data manager ([#191](https://github.com/blackbaud/skyux/issues/191)) ([018fb63](https://github.com/blackbaud/skyux/commit/018fb63bfc4f5bc9117996937eae2306ffe834c4))
- **components/datetime:** add `SkyDateRange`, `SkyDateRangeCalculatorGetValueFunction`, and `SkyDateRangeCalculatorValidateFunction` to exports API ([#187](https://github.com/blackbaud/skyux/issues/187)) ([8ffcb56](https://github.com/blackbaud/skyux/commit/8ffcb568fd79706ef8541cad3a67a09584c503af))

## [5.9.0](https://github.com/blackbaud/skyux/compare/5.8.4...5.9.0) (2022-04-26)

### Features

- **components/pages:** add recently accessed service support ([#183](https://github.com/blackbaud/skyux/issues/183)) ([ab97542](https://github.com/blackbaud/skyux/commit/ab97542edc3cfb3f7e816504f0cc95ca59d4ad75))

## [6.0.0-beta.7](https://github.com/blackbaud/skyux/compare/6.0.0-beta.6...6.0.0-beta.7) (2022-04-22)

### Bug Fixes

- **components/ag-grid:** respect value of deprecated `frameworkComponents` ([#181](https://github.com/blackbaud/skyux/issues/181)) ([b741f2f](https://github.com/blackbaud/skyux/commit/b741f2ff68918b657e7ba9750ffcff39e11c8e86))

### Deprecations

- **components/grids:** `SkyGridComponent` is deprecated; use data grid instead ([#175](https://github.com/blackbaud/skyux/issues/175)) ([390e40e](https://github.com/blackbaud/skyux/commit/390e40ed4f9589bc8093350092bc8b54f85216ab))
- **components/select-field:** `SkySelectFieldComponent` is deprecated; use `SkyLookupComponent` instead ([#176](https://github.com/blackbaud/skyux/issues/176)) ([11976dc](https://github.com/blackbaud/skyux/commit/11976dc744d546eb67a5ada208252e72a72da1f3))
- list builder is deprecated; use data manager and an appropriate view instead ([#178](https://github.com/blackbaud/skyux/issues/178)) ([d19b63b](https://github.com/blackbaud/skyux/commit/d19b63b99cad4f2ab2d4d5f43cc7417618e99faf))

## [6.0.0-beta.6](https://github.com/blackbaud/skyux/compare/6.0.0-beta.5...6.0.0-beta.6) (2022-04-20)

### Deprecations

- **components/layout:** `SkyDefinitionListComponent` is deprecated; use `SkyDescriptionListComponent` instead ([#174](https://github.com/blackbaud/skyux/issues/174)) ([d105ded](https://github.com/blackbaud/skyux/commit/d105ded299bbc91ee8f00c94da7098e3d07515c9))

## [6.0.0-beta.5](https://github.com/blackbaud/skyux/compare/6.0.0-beta.4...6.0.0-beta.5) (2022-04-19)

### Features

- **components/ag-grid:** add support for `ag-grid-community@^27.2.0` ([#171](https://github.com/blackbaud/skyux/issues/171)) ([5b87ccf](https://github.com/blackbaud/skyux/commit/5b87ccf89459e313f513a31c502a36530d896c3f))

### Bug Fixes

- **apps/code-examples:** fix type errors for ag-grid basic code example ([#169](https://github.com/blackbaud/skyux/issues/169)) ([225b5ad](https://github.com/blackbaud/skyux/commit/225b5ade4400edd958bdb260ec645b1f775d4300))

## [6.0.0-beta.4](https://github.com/blackbaud/skyux/compare/6.0.0-beta.3...6.0.0-beta.4) (2022-04-18)

### ⚠ BREAKING CHANGES

- **components/ag-grid:** Drop support for `ag-grid-community@26.0.0`

### Features

- **components/ag-grid:** add support for `ag-grid-community@27.1.0` ([#148](https://github.com/blackbaud/skyux/issues/148)) ([597e9b0](https://github.com/blackbaud/skyux/commit/597e9b04a37c8f451f3d02e3eedaa0b9346baff0))
- **components/indicators:** replace `string` alert types with dedicated `SkyAlertType` type ([#164](https://github.com/blackbaud/skyux/issues/164)) ([abda1f3](https://github.com/blackbaud/skyux/commit/abda1f36d7a18f8b6feecbac181504e0f6a6f0f4))
- update `ng2-dragula` to `2.1.1` ([#155](https://github.com/blackbaud/skyux/issues/155)) ([47c6d54](https://github.com/blackbaud/skyux/commit/47c6d546a6199daa3c44b73b471cc4709d72aaf1))

### Bug Fixes

- **components/angular-tree-component:** update @circlon/angular-tree-component to 11.0.3 ([#150](https://github.com/blackbaud/skyux/issues/150)) ([#152](https://github.com/blackbaud/skyux/issues/152)) ([5ff7e58](https://github.com/blackbaud/skyux/commit/5ff7e582763a931ee58dc465b6d1304b83023dd2))

### [5.8.4](https://github.com/blackbaud/skyux/compare/5.8.3...5.8.4) (2022-04-18)

### Bug Fixes

- **components/angular-tree-component:** update `@circlon/angular-tree-component` to `11.0.3` ([#150](https://github.com/blackbaud/skyux/issues/150)) ([296c200](https://github.com/blackbaud/skyux/commit/296c20009b6c887735e270ef12b695c6eef64cc6))

## [6.0.0-beta.3](https://github.com/blackbaud/skyux/compare/6.0.0-beta.2...6.0.0-beta.3) (2022-04-12)

### ⚠ BREAKING CHANGES

- **components/data-manager:** The properties `additionalOptions`, `onClearAllClick`, and `onSelectAllClick` of
  `SkyDataViewConfig` are assigned more specific types.

### Features

- **components/ag-grid:** add text cell maxlength and number cell min/max options ([#113](https://github.com/blackbaud/skyux/issues/113)) ([#115](https://github.com/blackbaud/skyux/issues/115)) ([66e6e81](https://github.com/blackbaud/skyux/commit/66e6e81491180aeab03cda6c91ab09a643683db1))
- **components/core:** create a resize observer service as a media query service for modals ([#70](https://github.com/blackbaud/skyux/issues/70)) ([#116](https://github.com/blackbaud/skyux/issues/116)) ([fb86ca6](https://github.com/blackbaud/skyux/commit/fb86ca6a9a906b0c30a8d5e081057dfd77e1e440))
- update country field and phone field dependencies ([#111](https://github.com/blackbaud/skyux/issues/111)) ([#112](https://github.com/blackbaud/skyux/issues/112)) ([cfb7f90](https://github.com/blackbaud/skyux/commit/cfb7f90463bfe8913159208fc9722fb0ae926b00))

### Bug Fixes

- **components/ag-grid:** ag-grid: display validator popover using a delayed hover event ([#87](https://github.com/blackbaud/skyux/issues/87)) ([#110](https://github.com/blackbaud/skyux/issues/110)) ([5d402e7](https://github.com/blackbaud/skyux/commit/5d402e7d800a9685f5a24e70d01dc0bd09edbbb2))
- **components/ag-grid:** amend public exports API and JSDocs ([#132](https://github.com/blackbaud/skyux/issues/132)) ([#135](https://github.com/blackbaud/skyux/issues/135)) ([e2321f9](https://github.com/blackbaud/skyux/commit/e2321f94d74d20feb14897afc99f76d979db61a2))
- **components/ag-grid:** set lookup cell editor width to match column ([#126](https://github.com/blackbaud/skyux/issues/126)) ([#127](https://github.com/blackbaud/skyux/issues/127)) ([f50f9e9](https://github.com/blackbaud/skyux/commit/f50f9e97e2daa0ca02911a32ffc699d4149be772))
- **components/core:** fix inheritance issue with resize observer media query service ([#122](https://github.com/blackbaud/skyux/issues/122)) ([#124](https://github.com/blackbaud/skyux/issues/124)) ([1965495](https://github.com/blackbaud/skyux/commit/196549547e962f8ef8771ed957958ac991865e1c))
- **components/data-manager:** assign specific types to properties of `SkyDataViewConfig` ([#89](https://github.com/blackbaud/skyux/issues/89)) ([25c89f4](https://github.com/blackbaud/skyux/commit/25c89f41ea675dc65a2652e15721fee98b10edff))
- **components/lists:** add ARIA label to pagination link button ([#99](https://github.com/blackbaud/skyux/issues/99)) ([0239b1b](https://github.com/blackbaud/skyux/commit/0239b1b6a731de8c99cb8823cb8d1fa6ea885604))
- **components/popovers:** respect alignment and placement values supplied to the popover component ([#139](https://github.com/blackbaud/skyux/issues/139)) ([#141](https://github.com/blackbaud/skyux/issues/141)) ([dd1976d](https://github.com/blackbaud/skyux/commit/dd1976d3c22213a778bda42c8a63b6378fce1bca))
- **components/theme:** add package exports for sky.css ([#146](https://github.com/blackbaud/skyux/issues/146)) ([28f5df4](https://github.com/blackbaud/skyux/commit/28f5df495ae6b4a79b9fbde230f197c74b104c61))

### [5.8.3](https://github.com/blackbaud/skyux/compare/5.8.2...5.8.3) (2022-04-11)

### Bug Fixes

- **components/popovers:** respect alignment and placement values supplied to the popover component ([#139](https://github.com/blackbaud/skyux/issues/139)) ([03dc247](https://github.com/blackbaud/skyux/commit/03dc24722effde36597f9f5b8a557c4a85174775))

### [5.8.2](https://github.com/blackbaud/skyux/compare/5.8.1...5.8.2) (2022-04-08)

### Bug Fixes

- **components/ag-grid:** amend public exports API and JSDocs ([#132](https://github.com/blackbaud/skyux/issues/132)) ([f78d29a](https://github.com/blackbaud/skyux/commit/f78d29a1b6c3452fc20e2cbca6661b19c1c22096))
- **components/ag-grid:** set lookup cell editor width to match column ([#126](https://github.com/blackbaud/skyux/issues/126)) ([f51485a](https://github.com/blackbaud/skyux/commit/f51485acf73e510fb4267f843ec7b4a1526c59af))

### [5.8.1](https://github.com/blackbaud/skyux/compare/5.8.0...5.8.1) (2022-04-07)

### Bug Fixes

- **components/core:** fix inheritance issue with resize observer media query service ([#122](https://github.com/blackbaud/skyux/issues/122)) ([4bbf0c6](https://github.com/blackbaud/skyux/commit/4bbf0c61339f7ac50c74941554a7c6fc732ea979))

## [5.8.0](https://github.com/blackbaud/skyux/compare/5.7.2...5.8.0) (2022-04-07)

### Features

- **components/ag-grid:** add text cell maxlength and number cell min/max options ([#113](https://github.com/blackbaud/skyux/issues/113)) ([f20702d](https://github.com/blackbaud/skyux/commit/f20702dfa824c6cb7363383bda828b809d85d87e))
- **components/core:** create a resize observer service as a media query service for modals ([#70](https://github.com/blackbaud/skyux/issues/70)) ([08a5313](https://github.com/blackbaud/skyux/commit/08a5313d4b0bdeeb1a1502c12fc46e92868e2432))
- update country field and phone field dependencies ([#111](https://github.com/blackbaud/skyux/issues/111)) ([24fe035](https://github.com/blackbaud/skyux/commit/24fe035091a72d8a2f3656cd26a8ce2e8600fe66))

### Bug Fixes

- **components/ag-grid:** ag-grid: display validator popover using a delayed hover event ([#87](https://github.com/blackbaud/skyux/issues/87)) ([38ebddb](https://github.com/blackbaud/skyux/commit/38ebddb8dad56322757e3f222e17c0abcdb320b0))
- **components/lists:** add ARIA label to pagination link button ([#99](https://github.com/blackbaud/skyux/issues/99)) ([#114](https://github.com/blackbaud/skyux/issues/114)) ([c222aa0](https://github.com/blackbaud/skyux/commit/c222aa0c675148ea12bcfb704a202aea27b3f431))

## [6.0.0-beta.2](https://github.com/blackbaud/skyux/compare/6.0.0-beta.1...6.0.0-beta.2) (2022-04-01)

### Bug Fixes

- **components/lookup:** fix loop caused by highlighting empty search string ([#91](https://github.com/blackbaud/skyux/issues/91)) ([#101](https://github.com/blackbaud/skyux/issues/101)) ([ec20a27](https://github.com/blackbaud/skyux/commit/ec20a2790afcf56cb5a904cfe5795b6a44ba5e1b))
- **components/tabs:** fix disappearing URL params ([#77](https://github.com/blackbaud/skyux/issues/77)) ([#95](https://github.com/blackbaud/skyux/issues/95)) ([0fb92ab](https://github.com/blackbaud/skyux/commit/0fb92ab7340618c78f6f65a1218a74d911e8ef31))
- **migrations:** install `@angular/cdk` if relevant packages installed ([#96](https://github.com/blackbaud/skyux/issues/96)) ([69a2390](https://github.com/blackbaud/skyux/commit/69a2390175fa044a6379157a01c81d2ad66c81c0))
- **migrations:** remove extensions from tilde imports ([#102](https://github.com/blackbaud/skyux/issues/102)) ([c8793cf](https://github.com/blackbaud/skyux/commit/c8793cf6a207347a278db65588db10237567b854))

### [5.7.2](https://github.com/blackbaud/skyux/compare/5.7.1...5.7.2) (2022-04-01)

### Bug Fixes

- **components/lookup:** fix loop caused by highlighting empty search string ([#91](https://github.com/blackbaud/skyux/issues/91)) ([675c0d8](https://github.com/blackbaud/skyux/commit/675c0d8bc00c72570a5a17542628f971936aa05c))
- **components/tabs:** fix disappearing URL params ([#77](https://github.com/blackbaud/skyux/issues/77)) ([bd52111](https://github.com/blackbaud/skyux/commit/bd52111f37b00d6cf09dcf12247f0499b674c8cb))
- vulnerabilities remediation ([#93](https://github.com/blackbaud/skyux/issues/93)) ([036ec99](https://github.com/blackbaud/skyux/commit/036ec99632edb14f44445e83b2ab4cde59f70219))

## [6.0.0-beta.1](https://github.com/blackbaud/skyux/compare/6.0.0-beta.0...6.0.0-beta.1) (2022-03-30)

### Features

- **migrations:** add migrate schematic to fix SCSS tilde imports ([#94](https://github.com/blackbaud/skyux/issues/94)) ([1a579b9](https://github.com/blackbaud/skyux/commit/1a579b9eeccefbaa2bad2eda5213f1e805d044f7))

### Bug Fixes

- **components/theme:** add SCSS variables and mixins to package exports ([#92](https://github.com/blackbaud/skyux/issues/92)) ([ccf6ed7](https://github.com/blackbaud/skyux/commit/ccf6ed76f847de7c3ee299fd0c7f43b729352b2c))

## [6.0.0-beta.0](https://github.com/blackbaud/skyux/compare/5.7.1...6.0.0-beta.0) (2022-03-28)

### ⚠ BREAKING CHANGES

- **migrations:** Drop support for Angular 12

### Features

- **migrations:** add support for Angular v13 ([#85](https://github.com/blackbaud/skyux/issues/85)) ([291a024](https://github.com/blackbaud/skyux/commit/291a024398b0b291329b4be47488788b73c18273))

### [5.7.1](https://github.com/blackbaud/skyux/compare/5.7.0...5.7.1) (2022-03-28)

### Bug Fixes

- **components/action-bars:** summary action bar summaries can be added and removed dynamically ([#79](https://github.com/blackbaud/skyux/issues/79)) ([c6f4348](https://github.com/blackbaud/skyux/commit/c6f434855c758156ed5df7bbfd2c3b67f5e3ba7c))
- **components/forms:** browser autofill stylings on input box text areas cover the whole input box ([#80](https://github.com/blackbaud/skyux/issues/80)) ([0ef0eb7](https://github.com/blackbaud/skyux/commit/0ef0eb7d932ee2468487f2e3ae427417512cefb1))

## [5.7.0](https://github.com/blackbaud/skyux/compare/5.6.2...5.7.0) (2022-03-23)

### Features

- **components/layout:** implement scrollable host service in Back To Top component ([#65](https://github.com/blackbaud/skyux/issues/65)) ([49bc5f7](https://github.com/blackbaud/skyux/commit/49bc5f7a26800780c12b5044ac9f44b938f2384c))

### Bug Fixes

- **components/flyout:** navigating when a flyout is open does not throw an error ([#75](https://github.com/blackbaud/skyux/issues/75)) ([b18948b](https://github.com/blackbaud/skyux/commit/b18948b77d7f2da3a4a72cb88b2686dd24c95088))
- **components/lookup:** fix `toString` call on undefined value ([#69](https://github.com/blackbaud/skyux/issues/69)) ([f28b4a6](https://github.com/blackbaud/skyux/commit/f28b4a6e3700873e428173639b6785a3322d30cc))
- **components/router:** fix skyhref resolution with onpush change detection ([#71](https://github.com/blackbaud/skyux/issues/71)) ([4246387](https://github.com/blackbaud/skyux/commit/4246387666d50242baa8ed3ca5c675a1165181f4))

### [5.6.2](https://github.com/blackbaud/skyux/compare/5.6.1...5.6.2) (2022-03-11)

### Bug Fixes

- **components/datetime:** emit value change event only once when setting the control value of a datepicker ([#49](https://github.com/blackbaud/skyux/issues/49)) ([06c15fa](https://github.com/blackbaud/skyux/commit/06c15fad01b9803a55080ba0cfef50ddf5dce5d4))
- **components/lookup:** open lookup show more modal correctly when no value is given while in single select mode ([#53](https://github.com/blackbaud/skyux/issues/53)) ([e296d9f](https://github.com/blackbaud/skyux/commit/e296d9fa01beb2bc770ae69a4a0a6b95401e4389))

### [5.6.1](https://github.com/blackbaud/skyux/compare/5.6.0...5.6.1) (2022-03-04)

### Bug Fixes

- **text-editor:** updated `dompurify` dependency to version `2.3.6` ([#37](https://github.com/blackbaud/skyux/issues/37)) ([9bb7915](https://github.com/blackbaud/skyux/commit/9bb791583dcdfae011823d4b9021c4040514fb8b))

## 5.6.0 (2022-03-02)

### Features

- **ci:** Updated release process to follow `standard-version` changelog conventions.

### Bug Fixes

- **grids:** Fix grid component to properly update columns when they are changed via the `columns` input ([#6](https://github.com/blackbaud/skyux/issues/6)) ([b3bf822](https://github.com/blackbaud/skyux/commit/b3bf822653671050e2cbc711fb2c2245df311957))
- **grids:** Fix the grid component to not improperly add the aria-selected property to grid rows ([#3](https://github.com/blackbaud/skyux/issues/3)) ([117da75](https://github.com/blackbaud/skyux/commit/117da755814d88fc6d7906b390699ddafe641c79))
- **ng-add:** only add config if none exist ([#4](https://github.com/blackbaud/skyux/issues/4)) ([a859f9b](https://github.com/blackbaud/skyux/commit/a859f9b40134a21d09a1fdad77bbe1c9e7ce285a))
- **prettier-schematics:** Fix dist bundle to include the collection.json file ([#11](https://github.com/blackbaud/skyux/issues/11)) ([fda225d](https://github.com/blackbaud/skyux/commit/fda225dc4324d5eec6fd1aeb0881ab464c33ceee))

## 5.5.0 (2022-02-25)

- First stable release for monorepo.

## 5.5.0-beta.0 (2022-02-25)

- First beta release for monorepo.
