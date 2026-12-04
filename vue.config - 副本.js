const path = require('path')
const webpack = require('webpack')
const createThemeColorReplacerPlugin = require('./config/plugin.config')

function resolve(dir) {
    return path.join(__dirname, dir)
}

const isProd = process.env.NODE_ENV === 'production'

const assetsCDN = {
    // webpack build externals
    externals: {
        // vue: 'Vue',
        // 'vue-router': 'VueRouter',
        // vuex: 'Vuex',
        // axios: 'axios'
        vue: 'Vue',
        'vue-router': 'VueRouter',
        vuex: 'Vuex',
        axios: 'axios',
        nprogress: 'NProgress',
        clipboard: 'ClipboardJS',
        '@antv/data-set': 'DataSet',
        'js-cookie': 'Cookies'
    },
    css: [],
    // https://unpkg.com/browse/vue@2.6.10/
    js: [
        // '//cdn.jsdelivr.net/npm/vue@2.6.10/dist/vue.min.js',
        // '//cdn.jsdelivr.net/npm/vue-router@3.1.3/dist/vue-router.min.js',
        // '//cdn.jsdelivr.net/npm/vuex@3.1.1/dist/vuex.min.js',
        // '//cdn.jsdelivr.net/npm/axios@0.19.0/dist/axios.min.js'
    ]
}

// vue.config.js
const vueConfig = {
    // publicPath: process.env.NODE_ENV === "production" ? "/" : "/",
    publicPath: './',
    outputDir: 'dist',
    assetsDir: '',
    // configureWebpack: {
    //     // webpack plugins
    //     plugins: [
    //         // Ignore all locale files of moment.js
    //         // new webpack.IgnorePlugin(/^\.\/locale$/, /moment$/)
    //     ],
    //     // if prod, add externals
    //     // externals: isProd ? assetsCDN.externals : {}
    // },
    configureWebpack: config => {
        // 开启gzip压缩
        if (isProd) {
            config.plugins.push(createThemeColorReplacerPlugin());
            // config.plugins.push(new CompressionWebpackPlugin({
            //   algorithm: 'gzip',
            //   test: /\.js$|\.html$|\.json$|\.css/,
            //   threshold: 10240,
            //   minRatio: 0.8
            // }));
            // 开启分离js
            config.optimization = {
                runtimeChunk: 'single',
                splitChunks: {
                    chunks: 'all',
                    maxInitialRequests: Infinity,
                    minSize: 20000,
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
                }
            };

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

        // if prod is on
        // assets require on cdn
        if (isProd) {
            config.plugin('html').tap(args => {
                args[0].cdn = assetsCDN
                return args
            })
        }
    },

    css: {
        loaderOptions: {
            less: {
                modifyVars: {
                    // less vars，customize ant design theme

                    // 'primary-color': '#52C41A',
                    // 'link-color': '#52C41A',
                    // 'border-radius-base': '4px'
                },
                // DO NOT REMOVE THIS LINE
                javascriptEnabled: true
            }
        }
    },

    devServer: {
        // development server port 8000
        port: 8000
        // If you want to turn on the proxy, please remove the mockjs /src/main.jsL11
        // proxy: {
        //   '/api': {
        //     target: 'https://mock.ihx.me/mock/5baf3052f7da7e07e04a5116/antd-pro',
        //     ws: false,
        //     changeOrigin: true
        //   }
        // }
    },

    // disable source map in production
    productionSourceMap: false,
    lintOnSave: false,
    // babel-loader no-ignore node_modules/*
    transpileDependencies: []
}

// preview.pro.loacg.com only do not use in your production;
// if (process.env.VUE_APP_PREVIEW === 'true') {
//     console.log('VUE_APP_PREVIEW', true)
//     // add `ThemeColorReplacer` plugin to webpack plugins
//     vueConfig.configureWebpack.plugins.push(createThemeColorReplacerPlugin())
// }

module.exports = vueConfig
