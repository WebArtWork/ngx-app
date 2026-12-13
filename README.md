# ngx-app

Live demos and API docs of every [`@wawjs/ngx-*`](https://github.com/WebArtWork/ngx-packages) Angular
package from Web Art Work: **https://ngx-app.webart.work**

The site is built from the published npm versions, so each page shows what an app gets when it
installs the package. Every page is prerendered, which also checks that the packages work with SSR.

| Package | Demo |
| --- | --- |
| `@wawjs/ngx-core` | [/core](https://ngx-app.webart.work/core) |
| `@wawjs/ngx-http` | [/http](https://ngx-app.webart.work/http) |
| `@wawjs/ngx-crud` | [/crud](https://ngx-app.webart.work/crud) |
| `@wawjs/ngx-ui` | [/ui](https://ngx-app.webart.work/ui) |
| `@wawjs/ngx-form` | [/form](https://ngx-app.webart.work/form) |
| `@wawjs/ngx-map` | [/map](https://ngx-app.webart.work/map) |
| `@wawjs/ngx-translate` | [/translate](https://ngx-app.webart.work/translate) |
| `@wawjs/ngx-translate-firebase` | [/translate-firebase](https://ngx-app.webart.work/translate-firebase) |
| `@wawjs/ngx-datetime` | [/datetime](https://ngx-app.webart.work/datetime) |
| `@wawjs/ngx-socket` | [/socket](https://ngx-app.webart.work/socket) |
| `@wawjs/ngx-rtc` | [/rtc](https://ngx-app.webart.work/rtc) |
| `@wawjs/ngx-ace` | [/ace](https://ngx-app.webart.work/ace) |
| `@wawjs/ngx-fabric` | [/fabric](https://ngx-app.webart.work/fabric) |
| `@wawjs/ngx-tinymce` | [/tinymce](https://ngx-app.webart.work/tinymce) |

## Development

Node.js 24.

```shell
npm install
npm start        # http://localhost:4200
npm test
npm run build    # static site in dist/app/browser
```

To try an unreleased package change, install the pkg.pr.new preview build linked in the
`ngx-packages` pull request, then switch back to the published version.

## License

MIT
