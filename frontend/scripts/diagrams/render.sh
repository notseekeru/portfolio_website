#!/bin/sh
set -eu
cd "$(dirname "$0")"

CHROME=${CHROME:-}
if [ -z "$CHROME" ]; then
    for candidate in chromium chromium-browser google-chrome google-chrome-stable; do
        if command -v "$candidate" >/dev/null 2>&1; then
            CHROME=$(command -v "$candidate")
            break
        fi
    done
fi
if [ -z "$CHROME" ]; then
    printf '%s\n' "No Chromium found. Set CHROME=/path/to/chrome." >&2
    exit 1
fi

CWEBP=${CWEBP:-}
if [ -z "$CWEBP" ]; then
    for candidate in cwebp; do
        if command -v "$candidate" >/dev/null 2>&1; then
            CWEBP=$(command -v "$candidate")
            break
        fi
    done
fi
if [ -z "$CWEBP" ]; then
    printf '%s\n' "No cwebp found. Set CWEBP=/path/to/cwebp." >&2
    exit 1
fi

render() {
    html=$1
    size=$2
    out="$(pwd)/../../public/$3"
    tmp="$out.tmp.png"
    rm -f "$tmp"
    if ! "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-sandbox \
        --window-size="$size" --force-device-scale-factor=2 \
        --virtual-time-budget=8000 --run-all-compositor-stages-before-draw \
        --screenshot="$tmp" "file://$(pwd)/$html" >/dev/null 2>&1 || [ ! -f "$tmp" ]; then
        rm -f "$tmp"
        printf '%s\n' "render failed: $html" >&2
        exit 1
    fi
    "$CWEBP" -quiet -q 82 -m 6 -mt -metadata none "$tmp" -o "$out"
    rm -f "$tmp"
    printf '%s\n' "wrote public/$3"
}

render infra.html 1600,1300 infra-stack.webp
render serverless-flow.html 900,900 aws-serverless-flow.webp
render three-tier-legacy.html 720,620 aws-three-tier-legacy.webp
render cost-comparison.html 900,430 aws-cost-comparison.webp
render sre-sweep.html 840,724 sre-sweep-flow.webp
render sre-harness.html 840,630 sre-harness.webp
render sre-stack.html 840,880 sre-sweep-stack.webp
render sre-pool.html 900,504 sre-pool-tradeoff.webp
render sre-boundary.html 900,528 sre-boundary-ladder.webp
render sre-batches.html 900,578 sre-batches.webp
render cloud-automation.html 900,890 cloud-automation-stack.webp
render digging-the-wire.html 900,560 digging-the-wire.webp
render payment-rail.html 800,720 shipping-payment-rail.webp
render deploy-pipeline.html 900,580 shipping-deploy-pipeline.webp
render log-pipeline.html 760,710 shipping-log-pipeline.webp
render voice-path.html 900,760 shipping-voice-path.webp
render aws-single-az.html 840,600 aws-single-az.webp
render sre-then-now.html 840,400 sre-then-now.webp
render sre-spec-paths.html 840,520 sre-spec-paths.webp
render sre-config.html 840,700 sre-config.webp
render sre-tools.html 840,640 sre-tools.webp
render sre-port.html 940,650 sre-port.webp
render sre-vu.html 840,734 sre-vu.webp
render sre-identity.html 900,440 sre-identity.webp
render shipping-floor.html 840,428 shipping-floor.webp
render shipping-runner-order.html 840,470 shipping-runner-order.webp
render shipping-rail-path.html 840,480 shipping-rail-path.webp
render shipping-deleted.html 840,256 shipping-deleted.webp
