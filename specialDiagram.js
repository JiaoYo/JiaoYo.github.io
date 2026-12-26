function Ma(t, e) {
    let i, r;
    return (
        (i = e.calculative.worldRect.width < e.calculative.worldRect.height / 2 ? e.calculative.worldRect.width / 2 : e.calculative.worldRect.height / 4),
        (r = (1 * i) / 2),
        e.max || (e.max = 20),
        e.min || (e.min = -20),
        e.background || (e.background = '#F40'),
        (function (t, e) {
            var i;
            let r,
                n,
                o = e.calculative.worldRect.height,
                a = e.calculative.worldRect.width;
            r = a < o / 2 ? e.calculative.worldRect.width / 2 : o / 4;
            n = (1 * r) / 2;
            const s = e.min,
                c = e.max;
            let l = e.calculative.worldRect.x + 3 * n,
                h = e.calculative.worldRect.y;
            t.save(), (t.fillStyle = null != (i = e.fontColor) ? i : '#000');
            let d = a > o / 2 ? o / 20 : a / 10;
            t.font = d + 'px Arial';
            for (let u = s; u <= c; u++) {
                const i = La(e, u, r, n);
                t.beginPath(), t.moveTo(l, i + h), u % 10 == 0 ? ((t.lineWidth = 2), t.lineTo(l + (2 * n) / 3, i + h), t.fillText(u, l + 15 + d, i + 6 + h), t.stroke()) : ((t.lineWidth = 1), u % 5 == 0 ? t.lineTo(l + n / 2, i + h) : t.lineTo(l + n / 3, i + h)), t.stroke();
            }
            t.restore();
        })(t, e),
        (function (t, e, i, r) {
            t.beginPath(), t.arc(e.calculative.worldRect.x + i, e.calculative.worldRect.y + r, r, 0, Math.PI, !0);
            const n = Math.acos((1 * r) / i);
            t.arc(e.calculative.worldRect.x + i, e.calculative.worldRect.y + e.calculative.worldRect.height - i, i, n + Math.PI, -n, !0), t.lineTo(e.calculative.worldRect.x + i + r, e.calculative.worldRect.y + r), t.stroke(), t.closePath();
        })(t, e, i, r),
        (function (t, e, i, r) {
            let n,
                o = e.value;
            n = o < e.min ? La(e, e.min, i, r) : o > e.max ? La(e, e.max, i, r) : La(e, o, i, r);
            t.beginPath(), t.moveTo(e.calculative.worldRect.x + 3 * r, e.calculative.worldRect.y + n), t.rect(e.calculative.worldRect.x + r + 0.5, e.calculative.worldRect.y + n, 2 * r - 1, e.calculative.worldRect.height - i - n), t.closePath(), t.fill();
            const a = Math.acos((1 * r) / i);
            t.beginPath(), t.arc(e.calculative.worldRect.x + i, e.calculative.worldRect.y + e.calculative.worldRect.height - i, i - 0.5, a + Math.PI, -a, !0), t.fill(), t.closePath();
        })(t, e, i, r),
        t.closePath(),
        !1
    );
}

function La(t, e, i, r) {
    const n = (t.calculative.worldRect.height - 2 * i - r) / (t.max - t.min);
    return t.calculative.worldRect.height - 2 * i + n * t.min - n * e
}

function Da(t, e) {
    return function (t, e) {
        const i = e.calculative.worldRect.width
            , r = e.calculative.worldRect.height
            , n = i > r ? i : r
            , o = i > r ? r - 4 : i - 4;
        let a;
        a = i >= r ? o : n;
        const s = .2
            , c = 1
            , l = Math.floor(10 * Math.random())
            , h = e.value / 100 * o;
        let d = 0
            , u = 0
            , f = 0
            , p = Math.abs(h - o / 2);
        h / (o / 2) >= 1 ? (d = e.calculative.worldRect.x + i / 2 - Math.sqrt(o / 2 * (o / 2) - p * p),
            e.calculative.worldRect.y,
            u = e.calculative.worldRect.x + i / 2 + Math.sqrt(o / 2 * (o / 2) - p * p),
            f = Math.asin(p / (o / 2))) : (d = e.calculative.worldRect.x + i / 2 - Math.sqrt(o / 2 * (o / 2) - p * p),
                e.calculative.worldRect.y,
                u = e.calculative.worldRect.x + i / 2 + Math.sqrt(o / 2 * (o / 2) - p * p),
                f = -Math.asin(p / (o / 2)));
        t.beginPath(),
            t.fillStyle = e.background,
            e.value > e.max && (t.fillStyle = e.maxBackground || "#f5222d");
        e.value < e.min && (t.fillStyle = e.minBackground || "#52c41a");
        t.arc(e.calculative.worldRect.x + i / 2, e.calculative.worldRect.y + r / 2, o / 2, -f, Math.PI + f);
        for (let v = d; v < u; v += 20 / (u - d)) {
            const i = c * Math.sin((d + v) * s + l) + e.calculative.worldRect.y + o / 2 - h;
            t.lineTo(v, a / 2 + i)
        }
        t.stroke(),
            t.fill(),
            t.closePath()
    }(t, e),
        e.scaleShow && function (t, e) {
            const i = e.calculative.worldRect.x
                , r = e.calculative.worldRect.y
                , n = e.calculative.worldRect.width
                , o = e.calculative.worldRect.height
                , a = n > o ? n : o
                , s = n > o ? o : n
                , c = Math.floor(s / 2)
                , l = 7
                , h = s
                , d = e.max
                , u = e.min;
            let f, p, v, g, y, w, m = 0;
            e.maxText || (e.maxText = "max");
            e.minText || (e.minText = "min");
            u && (n > o ? (f = Math.abs(r + (100 - u) / 100 * h - (r + h / 2)),
                p = Math.sqrt(Math.pow(c, 2) - Math.pow(f, 2)),
                v = c - p + i + a / 2 - s / 2) : (f = Math.abs(r + (100 - u) / 100 * h - (r + h / 2)),
                    p = Math.sqrt(Math.pow(c, 2) - Math.pow(f, 2)),
                    v = c - p + i));
            d && (n > o ? (g = Math.abs(r + (100 - d) / 100 * h - (r + h / 2)),
                y = Math.sqrt(Math.pow(c, 2) - Math.pow(g, 2)),
                w = c - y + i + a / 2 - s / 2) : (g = Math.abs(r + (100 - d) / 100 * h - (r + h / 2)),
                    y = Math.sqrt(Math.pow(c, 2) - Math.pow(g, 2)),
                    w = c - y + i));
            t.beginPath(),
                t.fillStyle = "#000";
            let x = s / 10;
            t.font = x + "px Arial",
                u && d ? v > w ? (m = v - w,
                    n >= o ? (t.moveTo(v, r + (100 - u) / 100 * h),
                        t.lineTo(v - l - m, r + (100 - u) / 100 * h),
                        t.direction = "rtl",
                        t.fillText(e.minText, v - l - m, r + (100 - u) / 100 * h + 3),
                        t.fillText(u, v - l - m, r + (100 - u) / 100 * h + x),
                        t.moveTo(w, r + (100 - d) / 100 * h),
                        t.lineTo(w - l, r + (100 - d) / 100 * h),
                        t.direction = "rtl",
                        t.fillText(e.maxText, w - l, r + (100 - d) / 100 * h + 3),
                        t.fillText(d, w - l, r + (100 - d) / 100 * h + x)) : (t.moveTo(v, r + (100 - u) / 100 * h + a / 2 - s / 2),
                            t.lineTo(v - l - m, r + (100 - u) / 100 * h + a / 2 - s / 2),
                            t.direction = "rtl",
                            t.fillText(e.minText, v - l - m, r + (100 - u) / 100 * h + a / 2 - s / 2 + 3),
                            t.fillText(u, v - l - m, r + (100 - u) / 100 * h + a / 2 - s / 2 + x),
                            t.moveTo(w, r + (100 - d) / 100 * h + a / 2 - s / 2),
                            t.lineTo(w - l, r + (100 - d) / 100 * h + a / 2 - s / 2),
                            t.direction = "rtl",
                            t.fillText(e.maxText, w - l, r + (100 - d) / 100 * h + a / 2 - s / 2 + 3),
                            t.fillText(d, w - l, r + (100 - d) / 100 * h + a / 2 - s / 2 + x))) : (m = w - v,
                                n >= o ? (t.moveTo(v, r + (100 - u) / 100 * h),
                                    t.lineTo(v - l, r + (100 - u) / 100 * h),
                                    t.direction = "rtl",
                                    t.fillText(e.minText, v - l, r + (100 - u) / 100 * h + 3),
                                    t.fillText(u, v - l, r + (100 - u) / 100 * h + 15),
                                    t.moveTo(w, r + (100 - d) / 100 * h),
                                    t.lineTo(w - l - m, r + (100 - d) / 100 * h),
                                    t.direction = "rtl",
                                    t.fillText(e.maxText, w - l - m, r + (100 - d) / 100 * h + 3),
                                    t.fillText(d, w - l - m, r + (100 - d) / 100 * h + 15)) : (t.moveTo(v, r + (100 - u) / 100 * h + a / 2 - s / 2),
                                        t.lineTo(v - l, r + (100 - u) / 100 * h + a / 2 - s / 2),
                                        t.direction = "rtl",
                                        t.fillText(e.minText, v - l, r + (100 - u) / 100 * h + a / 2 - s / 2 + 3),
                                        t.fillText(u, v - l, r + (100 - u) / 100 * h + a / 2 - s / 2 + x),
                                        t.moveTo(w, r + (100 - d) / 100 * h + a / 2 - s / 2),
                                        t.lineTo(w - l - m, r + (100 - d) / 100 * h + a / 2 - s / 2),
                                        t.direction = "rtl",
                                        t.fillText(e.maxText, w - l - m, r + (100 - d) / 100 * h + a / 2 - s / 2 + 3),
                                        t.fillText(d, w - l - m, r + (100 - d) / 100 * h + a / 2 - s / 2 + x))) : u && !d ? n >= o ? (t.moveTo(v, r + (100 - u) / 100 * h),
                                            t.lineTo(v - l, r + (100 - u) / 100 * h),
                                            t.direction = "rtl",
                                            t.fillText(e.minText, v - l, r + (100 - u) / 100 * h + 3),
                                            t.fillText(u, v - l, r + (100 - u) / 100 * h + 15)) : (t.moveTo(v, r + (100 - u) / 100 * h + a / 2 - s / 2),
                                                t.lineTo(v - l, r + (100 - u) / 100 * h + a / 2 - s / 2),
                                                t.direction = "rtl",
                                                t.fillText(e.minText, v - l, r + (100 - u) / 100 * h + a / 2 - s / 2 + 3),
                                                t.fillText(u, v - l, r + (100 - u) / 100 * h + a / 2 - s / 2 + x)) : d && !u && (n >= o ? (t.moveTo(w, r + (100 - d) / 100 * h),
                                                    t.lineTo(w - l, r + (100 - d) / 100 * h),
                                                    t.direction = "rtl",
                                                    t.fillText(e.maxText, w - l, r + (100 - d) / 100 * h + 3),
                                                    t.fillText(d, w - l, r + (100 - d) / 100 * h + 15)) : (t.moveTo(w, r + (100 - d) / 100 * h + a / 2 - s / 2),
                                                        t.lineTo(w - l, r + (100 - d) / 100 * h + a / 2 - s / 2),
                                                        t.direction = "rtl",
                                                        t.fillText(e.maxText, w - l, r + (100 - d) / 100 * h + a / 2 - s / 2 + 3),
                                                        t.fillText(d, w - l, r + (100 - d) / 100 * h + a / 2 - s / 2 + x)));
            t.stroke(),
                t.closePath()
        }(t, e),
        function (t, e) {
            const i = e.calculative.worldRect.width > e.calculative.worldRect.height ? e.calculative.worldRect.height : e.calculative.worldRect.width
                , r = e.calculative.worldRect.width > e.calculative.worldRect.height ? e.calculative.worldRect.width : e.calculative.worldRect.height
                , n = Math.floor(i / 2)
                , o = 2;
            let a = e.calculative.worldRect.x
                , s = e.calculative.worldRect.y;
            const c = n - o / 2;
            let l, h;
            e.lineWidth = o,
                e.calculative.worldRect.width > e.calculative.worldRect.height ? (l = a + r / 2,
                    h = s + n) : e.calculative.worldRect.width < e.calculative.worldRect.height ? (l = a + n,
                        h = s + r / 2) : (l = a + n,
                            h = s + n);
            t.beginPath(),
                t.moveTo(l + c, h),
                t.arc(l, h, c, 0, 2 * Math.PI),
                t.stroke(),
                t.closePath()
        }(t, e),
        !1
}

function Na(t, e) {
    const { x: i, y: r, width: n, height: o } = e.calculative.worldRect;
    t.save();
    const a = isFinite(t.globalAlpha) ? t.globalAlpha : 1;
    if (0 === e.displayStatus) {
        const e = 70 / 513 * o
            , s = 93 / 513 * n
            , c = 219 / 512 * n
            , l = 135 / 513 * o
            , h = 250 / 513 * o;
        t.beginPath(),
            t.rect(i, r + o - e, n, e),
            t.closePath(),
            t.globalAlpha = .45 * a,
            t.stroke(),
            t.globalAlpha = .5 * a,
            t.fill(),
            t.beginPath(),
            t.moveTo(i + n / 2 - c, r + o - e),
            t.lineTo(i + n / 2 - c, r + l),
            t.arc(i + n / 2, r + l, c, Math.PI, 2 * Math.PI),
            t.lineTo(i + n / 2 + c, r + o - e),
            t.closePath(),
            t.globalAlpha = .45 * a,
            t.stroke(),
            t.globalAlpha = .25 * a,
            t.fill(),
            t.beginPath(),
            t.moveTo(i + n / 2 - s, r + o - e),
            t.lineTo(i + n / 2 - s, r + h),
            t.arc(i + n / 2, r + h, s, Math.PI, 2 * Math.PI),
            t.lineTo(i + n / 2 + s, r + o - e),
            t.closePath(),
            t.globalAlpha = .45 * a,
            t.stroke(),
            t.globalAlpha = .5 * a,
            t.fill()
    } else if (1 === e.displayStatus) {
        t.beginPath(),
            t.rect(i, r, n, o),
            t.closePath(),
            t.globalAlpha = .45 * a,
            t.stroke(),
            t.globalAlpha = .25 * a,
            t.fill();
        let e = n / 10;
        n > o && (e = o / 10),
            t.beginPath(),
            t.rect(i + e, r + e, n - 2 * e, o - 2 * e),
            t.closePath(),
            t.globalAlpha = .45 * a,
            t.stroke(),
            t.globalAlpha = .5 * a,
            t.fill()
    } else if (2 === e.displayStatus) {
        t.beginPath();
        let e = n / 2;
        n > o && (e = o / 2),
            t.arc(i + n / 2, r + o / 2, e - e / 5, 0, 2 * Math.PI),
            t.closePath(),
            t.globalAlpha = .45 * a,
            t.stroke(),
            t.globalAlpha = .25 * a,
            t.fill(),
            t.beginPath(),
            t.arc(i + n / 2, r + o / 2, e, 0, 2 * Math.PI),
            t.closePath(),
            t.globalAlpha = .45 * a,
            t.stroke(),
            t.globalAlpha = .5 * a,
            t.fill()
    }
    return t.restore(),
        !1
}

function Oa(t, e) {
    let i = e.x
        , r = e.y
        , n = e.width
        , o = e.height
        , a = n;
    return o < n && (a = o),
        t.beginPath(),
        t.strokeStyle = e.background,
        t.moveTo(i + n / 2 - a / 4, r),
        t.lineWidth = a / 6,
        t.rect(i + n / 2 - a / 4 + a / 12, r + a / 12, a / 3, 120 / 144 * a - a / 6),
        t.stroke(),
        t.closePath(),
        t.beginPath(),
        t.fillStyle = e.color,
        t.strokeStyle = e.color,
        t.lineWidth = 1,
        e.switch ? t.rect(i + n / 2 - a / 36, r + 60 / 144 * a - .46875 * a, a / 18, .46875 * a) : t.rect(i + n / 2 - a / 36, r + 60 / 144 * a, a / 18, .46875 * a),
        t.stroke(),
        t.fill(),
        t.closePath(),
        t.beginPath(),
        e.switch ? t.arc(i + n / 2, r + 60 / 144 * a - .46875 * a, 16 / 144 * a, 0, 2 * Math.PI) : t.arc(i + n / 2, r + 60 / 144 * a + .46875 * a, 16 / 144 * a, 0, 2 * Math.PI),
        t.stroke(),
        t.fill(),
        !1
}
function Ba(t, e) {
    let i = e.x
        , r = e.y
        , n = e.width
        , o = e.height
        , a = o;
    return o > n && (a = n),
        a = 3 * a / 2,
        t.beginPath(),
        function (t, e, i, r, n, o) {
            var a, s;
            for (s = 2 * Math.PI / n,
                t.save(),
                t.fillStyle = e.background,
                t.strokeStyle = e.background,
                t.lineWidth = 1,
                t.translate(i, r),
                t.moveTo(-o, 0),
                t.beginPath(),
                a = 0; a < n; a++)
                t.rotate(s),
                    t.lineTo(-o, 0);
            t.closePath(),
                t.stroke(),
                t.fill(),
                t.restore()
        }(t, e, i + n / 2, r + o / 2, 6, a / 4),
        t.beginPath(),
        t.fillStyle = e.color,
        t.arc(i + n / 2, r + o / 2, a / 8, 0, 2 * Math.PI),
        t.fill(),
        t.beginPath(),
        t.fillStyle = e.color,
        e.switch ? (t.moveTo(i + n / 2 + a / 12, r + o / 2),
            t.arc(i + n / 2, r + o / 2, a / 12, 0, Math.PI),
            t.lineTo(i + n / 2 - a / 12, r + o / 2 - a / 4 + a / 12),
            t.arc(i + n / 2, r + o / 2 - a / 4 + a / 12, a / 12, Math.PI, 2 * Math.PI),
            t.closePath(),
            t.stroke(),
            t.fill(),
            t.moveTo(i + n / 2 + a / 8, r + o / 2 - a / 4),
            t.arc(i + n / 2, r + o / 2 - a / 4, a / 8, 0, 2 * Math.PI),
            t.stroke(),
            t.fill()) : (t.moveTo(i + n / 2 - a / 12, r + o / 2),
                t.arc(i + n / 2, r + o / 2, a / 12, Math.PI, 2 * Math.PI),
                t.lineTo(i + n / 2 + a / 12, r + o / 2 + a / 4 - a / 12),
                t.arc(i + n / 2, r + o / 2 + a / 4 - a / 12, a / 12, 0, Math.PI),
                t.closePath(),
                t.stroke(),
                t.fill(),
                t.moveTo(i + n / 2 + a / 8, r + o / 2 + a / 4),
                t.arc(i + n / 2, r + o / 2 + a / 4, a / 8, 0, 2 * Math.PI),
                t.stroke(),
                t.fill()),
        !1
}

export function specialPens() {
    return {
        thermometer: Ma,
        watermeter: Da,
        indicatorLight: Na,
        toggleSwitch: Ba,
        knifeSwitch: Oa
    };
}