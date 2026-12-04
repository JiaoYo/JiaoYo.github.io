const path = require('path')
const webpack = require('webpack')
const UglyfyJsPlugin = require('uglifyjs-webpack-plugin');
const createThemeColorReplacerPlugin = require('./config/plugin.config')
const CompressionWebpackPlugin = require('compression-webpack-plugin')

// const productionGzipExtensions = ['js', 'css']
const productionGzipExtensions = /\.(js|css|json|txt|html|ico|svg)(\?.*)?$/i;


function resolve(dir) {
    return path.join(__dirname, dir)
}

const isProd = process.env.NODE_ENV === 'production'

// webpack build externals
const externals = {
    vue: 'Vue',
    'vue-router': 'VueRouter',
    vuex: 'Vuex',
    axios: 'axios',
    nprogress: 'NProgress',
    clipboard: 'ClipboardJS',
    '@antv/data-set': 'DataSet',
    'js-cookie': 'Cookies',
    // xlsx: 'XLSX',
    // 'monemt': 'moment',
    // 'echarts': 'echarts',
    // 'BaiduMap': 'BaiduMap',
    // 'ant-design-vue': 'antd',
    // 'vxe-table': 'VXETable',
    // 'xe-utils': 'xe-utils'
}

const assetsCDN = {
    css: [],
    js: [
        '/static/vue.min.js',
        '/static/vue-router.min.js',
        '/static/vuex.min.js',
        '/static/axios.min.js',
        '/static/nprogress.min.js',
        '/static/clipboard.min.js',
        '/static/data-set.js',
        '/static/js.cookie.min.js',
        // 'https://ems.shyyjn.com:8443/static/vue.min.js',
        // 'https://ems.shyyjn.com:8443/static/vue-router.min.js',
        // 'https://ems.shyyjn.com:8443/static/vuex.min.js',
        // 'https://ems.shyyjn.com:8443/static/axios.min.js',
        // 'https://ems.shyyjn.com:8443/static/nprogress.min.js',
        // 'https://ems.shyyjn.com:8443/static/clipboard.min.js',
        // 'https://ems.shyyjn.com:8443/static/data-set.js',
        // 'https://ems.shyyjn.com:8443/static/js.cookie.min.js',
        // 'https://cdn.staticfile.org/vue/2.6.11/vue.min.js',
        // 'https://unpkg.com/vue-router@3.3.4/dist/vue-router.min.js',
        // 'https://unpkg.com/vuex@3.4.0/dist/vuex.min.js',
        // 'https://cdn.staticfile.org/axios/0.19.2/axios.min.js',
        // 'https://cdn.staticfile.org/nprogress/0.2.0/nprogress.min.js',
        // 'https://clipboardjs.com/dist/clipboard.min.js',
        // 'https://unpkg.com/@antv/data-set@0.11.8/build/data-set.js',
        // 'https://cdn.staticfile.org/js-cookie/2.2.1/js.cookie.min.js',
        // // 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.17.0/xlsx.min.js',
        // // 'https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.24.0/moment.min.js',
        // // 'https://cdn.bootcdn.net/ajax/libs/echarts/4.7.0/echarts.min.js',
        // // 'https://unpkg.com/vue-baidu-map@0.21.22/index.js',
        // // 'https://cdn.jsdelivr.net/npm/ant-design-vue@1.7.2/dist/antd.min.js',
        // // 'https://cdn.jsdelivr.net/npm/vxe-table@3.5.6',
        // // 'https://cdn.jsdelivr.net/npm/xe-utils@3.5.4'
    ]
}

const vueConfig = {
    publicPath: process.env.NODE_ENV === "production" ? "./" : "/",
    // publicPath: './',
    outputDir: 'dist',
    assetsDir: '',
    // configureWebpack: {
    //     // webpack plugins
    //     plugins: [
    //         // Ignore all locale files of moment.js
    //         // new webpack.IgnorePlugin(/^\.\/locale$/, /moment$/)
    //     ],
    //     // if prod, add externals
    //     // externals: isProd ? externals : {}
    // },
    // configureWebpack: {
    //     module: {
    //         rules: [
    //             {
    //                 test: /\.mjs$/,
    //                 include: /node_modules/,
    //                 type: "javascript/auto"
    //             }
    //         ]
    //     }
    // }, //增加
    configureWebpack: config => {
        config.entry.app = ["babel-polyfill", "whatwg-fetch", "./src/main.js"];
        config.performance = {
            hints: false
        }
        config.plugins.push(createThemeColorReplacerPlugin());
        if (isProd) {
            config.externals = externals

            // 代码压缩
            config.plugins.push(
                new UglyfyJsPlugin({
                    uglifyOptions: {
                        output: {
                            comments: false, // 去掉注释
                        },
                        //生产环境自动删除console
                        compress: {
                            drop_debugger: true,
                            drop_console: true,
                            pure_funcs: ['console.log']
                        }
                    },
                    sourceMap: false,
                    parallel: true
                })
            );
            // config.optimization = {
            //     runtimeChunk: 'single',
            //     splitChunks: {
            //         chunks: 'all',
            //         maxInitialRequests: Infinity,
            //         minSize: 20000,
            //         cacheGroups: {
            //             vendor: {
            //                 test: /[\\/]node_modules[\\/]/,
            //                 name(module) {
            //                     // get the name. E.g. node_modules/packageName/not/this/part.js
            //                     // or node_modules/packageName
            //                     const packageName = module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)[1]
            //                     // npm package names are URL-safe, but some servers don't like @ symbols
            //                     return `npm.${packageName.replace('@', '')}`
            //                 }
            //             }
            //         }
            //     }
            // };

            // 生产环境下将资源压缩成gzip格式
            // add `CompressionWebpack` plugin to webpack plugins
            config.plugins.push(
                new CompressionWebpackPlugin({
                    algorithm: 'gzip',
                    // test: new RegExp('\\.(' + productionGzipExtensions.join('|') + ')$'),
                    test: productionGzipExtensions,
                    // threshold: 10240,
                    threshold: 4096,
                    minRatio: 0.8
                })
            );

            // 取消webpack警告的性能提示
            config.performance = {
                hints: 'warning',
                //入口起点的最大体积
                maxEntrypointSize: 50000000,
                //生成文件的最大体积
                maxAssetSize: 30000000,
                //只给出 js 文件的性能提示
                assetFilter: function (assetFilename) {
                    return assetFilename.endsWith('.js');
                }
            }

        }
    },

    chainWebpack: (config) => {
        // 移除prefetch插件
        config.plugins.delete('prefetch');

        config.resolve.alias
            .set('@$', resolve('src'))

        const svgRule = config.module.rule('svg')
        svgRule.uses.clear()
        svgRule
            .oneOf('inline')
            .resourceQuery(/inline/)
            .use('vue-svg-icon-loader')
            .loader('vue-svg-icon-loader')
            .end()
            .end()
            .oneOf('external')
            .use('file-loader')
            .loader('file-loader')
            .options({
                name: 'assets/[name].[hash:8].[ext]'
            })

        // 生产环境下关闭css压缩的 colormin 项，因为此项优化与主题色替换功能冲突
        // if (isProd) {
        //     config.plugin('optimize-css')
        //         .tap(args => {
        //             args[0].cssnanoOptions.preset[1].colormin = false
        //             return args
        //         })
        // }

        // if prod is on
        // assets require on cdn
        if (isProd) {
            // 开启分离js
            config.optimization.splitChunks({
                chunks: 'all',
                maxInitialRequests: Infinity,
                minSize: 30000,
                minChunks: 1,  // 表示被引用次数，默认为1；
                // maxAsyncRequests: 5,  //所有异步请求不得超过5个
                // maxInitialRequests: 3,  //初始话并行请求不得超过3个
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name(module) {
                            // get the name. E.g. node_modules/packageName/not/this/part.js
                            // or node_modules/packageName
                            const packageName = module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)[1]
                            // npm package names are URL-safe, but some servers don't like @ symbols
                            return `npm.${packageName.replace('@', '')}`
                        }
                    }
                }
            });
            config.plugin('html').tap(args => {
                args[0].cdn = assetsCDN
                return args
            })
        }
    },

    css: {
        loaderOptions: {
            less: {
                modifyVars: {},
                // DO NOT REMOVE THIS LINE
                javascriptEnabled: true
            }
        }
    },

    devServer: {
        port: 8000
    },

    // disable source map in production
    productionSourceMap: false,
    lintOnSave: false,
    // babel-loader no-ignore node_modules/*
    transpileDependencies: [
        'docx-preview'
    ]
}

module.exports = vueConfig
