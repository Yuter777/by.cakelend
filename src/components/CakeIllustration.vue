<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 300 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="select-none"
  >
    <!-- Plate shadow -->
    <ellipse cx="150" cy="270" rx="80" ry="12" fill="rgba(244,114,182,0.12)"/>

    <!-- Plate -->
    <ellipse cx="150" cy="258" rx="78" ry="10" fill="#fce7f3"/>
    <ellipse cx="150" cy="256" rx="78" ry="10" fill="#fdf2f8"/>

    <!-- Cake base (bottom tier) -->
    <rect x="72" y="200" width="156" height="52" rx="10" fill="#fbcfe8"/>
    <rect x="72" y="200" width="156" height="12" rx="6" fill="#f9a8d4"/>

    <!-- Bottom tier decoration – ruffles -->
    <path d="M72 212 Q90 206 108 212 Q126 218 144 212 Q162 206 180 212 Q198 218 216 212 Q228 206 228 212" stroke="#f472b6" stroke-width="2" fill="none" opacity="0.6"/>

    <!-- Middle tier -->
    <rect x="90" y="148" width="120" height="56" rx="9" fill="#fce7f3"/>
    <rect x="90" y="148" width="120" height="12" rx="6" fill="#fbcfe8"/>

    <!-- Middle tier decoration -->
    <circle cx="120" cy="172" r="5" fill="#f472b6" opacity="0.5"/>
    <circle cx="150" cy="168" r="5" fill="#ec4899" opacity="0.5"/>
    <circle cx="180" cy="172" r="5" fill="#f472b6" opacity="0.5"/>

    <!-- Top tier -->
    <rect x="108" y="102" width="84" height="50" rx="8" fill="#fdf2f8"/>
    <rect x="108" y="102" width="84" height="10" rx="5" fill="#fbcfe8"/>

    <!-- Top tier gold stripe -->
    <rect x="108" y="128" width="84" height="3" rx="1.5" fill="#f0c080" opacity="0.7"/>

    <!-- Frosting drip – bottom tier -->
    <path d="M82 200 Q88 188 94 200 Q100 188 106 200 Q112 184 118 200 Q124 188 130 200 Q136 186 142 200 Q148 188 154 200 Q160 186 166 200 Q172 188 178 200 Q184 186 190 200 Q196 188 202 200 Q208 186 214 200 Q220 188 226 200" fill="#fdf2f8" stroke="#fbcfe8" stroke-width="0.5"/>

    <!-- Frosting drip – middle tier -->
    <path d="M96 148 Q102 138 108 148 Q114 136 120 148 Q126 138 132 148 Q138 136 144 148 Q150 138 156 148 Q162 136 168 148 Q174 138 180 148 Q186 136 192 148 Q198 138 204 148" fill="#fdf2f8" stroke="#fce7f3" stroke-width="0.5"/>

    <!-- Macarons on top -->
    <ellipse cx="150" cy="100" rx="20" ry="9" fill="#f9a8d4"/>
    <ellipse cx="150" cy="96" rx="18" ry="8" fill="#fbcfe8"/>
    <ellipse cx="150" cy="92" rx="20" ry="9" fill="#f9a8d4"/>
    <ellipse cx="150" cy="88" rx="18" ry="6" fill="#fce7f3"/>

    <!-- Roses on cake top -->
    <circle cx="130" cy="98" r="8" fill="#f472b6" opacity="0.7"/>
    <circle cx="130" cy="98" r="5" fill="#ec4899" opacity="0.8"/>
    <circle cx="170" cy="98" r="8" fill="#f472b6" opacity="0.7"/>
    <circle cx="170" cy="98" r="5" fill="#ec4899" opacity="0.8"/>

    <!-- Candles -->
    <rect x="143" y="68" width="5" height="24" rx="2.5" fill="#fde68a"/>
    <rect x="152" y="62" width="5" height="30" rx="2.5" fill="#fbcfe8"/>
    <rect x="161" y="70" width="5" height="22" rx="2.5" fill="#fde68a"/>
    <!-- Flames -->
    <ellipse cx="145.5" cy="66" rx="4" ry="6" fill="#fbbf24" opacity="0.85"/>
    <ellipse cx="154.5" cy="60" rx="4" ry="6" fill="#fb923c" opacity="0.85"/>
    <ellipse cx="163.5" cy="68" rx="4" ry="6" fill="#fbbf24" opacity="0.85"/>
    <!-- Flame glow -->
    <ellipse cx="145.5" cy="66" rx="6" ry="8" fill="#fde68a" opacity="0.3"/>
    <ellipse cx="154.5" cy="60" rx="6" ry="8" fill="#fed7aa" opacity="0.3"/>

    <!-- Gold stars / sparkles -->
    <text x="56"  y="160" font-size="14" fill="#c9956a" opacity="0.7">✦</text>
    <text x="228" y="140" font-size="10" fill="#f472b6" opacity="0.8">✦</text>
    <text x="100" y="82"  font-size="8"  fill="#c9956a" opacity="0.6">✦</text>
    <text x="192" y="90"  font-size="12" fill="#f9a8d4" opacity="0.9">✦</text>
  </svg>
</template>

<script setup>
defineProps({
  size: { type: Number, default: 260 },
})
</script>
