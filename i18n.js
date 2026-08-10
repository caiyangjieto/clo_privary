/*
 * Wearo static pages i18n (zh-Hans / en)
 *
 * Language resolution order:
 *   1. ?lang= URL parameter (zh / zh-Hans / en)
 *   2. localStorage "wearo-lang" (persisted manual switch)
 *   3. navigator.language (zh* → zh, everything else → en)
 *
 * Usage in HTML:
 *   data-i18n="key"       → replaces textContent
 *   data-i18n-html="key"  → replaces innerHTML (for content containing markup)
 * English copy stays in the markup as the default for other languages and
 * no-JS fallback; when resolved language is "en" the page is left untouched.
 */
(function () {
    'use strict';

    var I18N = {
        'ui.lang_switch': { zh: 'English', en: '中文' },

        /* ---------- about.html ---------- */
        'about.title': { zh: '关于 - Wearo', en: 'About - Wearo' },
        'about.h1': { zh: '关于 Wearo', en: 'About Wearo' },
        'about.version': { zh: '版本 1.0.0', en: 'Version 1.0.0' },
        'about.what_h': { zh: 'Wearo 是什么？', en: 'What is Wearo?' },
        'about.what_p': { zh: '<strong>Wearo</strong> 是一款个人衣橱管理应用，帮你整理衣物、规划穿搭、了解穿着习惯。所有数据都在你的设备上完成——简单、私密、无干扰。', en: '<strong>Wearo</strong> is a personal wardrobe management app that helps you organize your clothing, plan outfits, and understand your dressing habits. Everything happens on your device — simple, private, and distraction-free.' },
        'about.features_h': { zh: '核心功能', en: 'Key Features' },
        'about.f1': { zh: '<strong>衣橱管理</strong>——按分类、颜色、季节、品牌和自定义标签录入每件衣物，一键筛选。', en: '<strong>Wardrobe Organization</strong> — catalog every item with category, color, season, brand, and custom tags, then filter with a single tap.' },
        'about.f2': { zh: '<strong>穿搭规划</strong>——把单品组合成穿搭，每天按当前季节给出推荐。', en: '<strong>Outfit Planning</strong> — combine items into outfits, and get a daily recommendation tailored to the current season.' },
        'about.f3': { zh: '<strong>天气感知</strong>——可选择共享位置获取当地实时气温，让今日推荐贴合真实天气。', en: '<strong>Weather Awareness</strong> — optionally share your location to fetch local temperature, making today\'s recommendation match the real weather.' },
        'about.f4': { zh: '<strong>穿着记录与洞察</strong>——记录每天穿什么，查看最常穿单品、分类均衡度、季节缺口等统计。', en: '<strong>Wear Tracking &amp; Insights</strong> — record what you wear, view statistics like most-worn items, category balance, and seasonal gaps.' },
        'about.f5': { zh: '<strong>本地优先与备份</strong>——所有数据保存在你的设备上，可随时导出、导入备份。', en: '<strong>Local-First &amp; Backup</strong> — all data stays on your device; export and import backups whenever you like.' },
        'about.f6': { zh: '<strong>双语支持</strong>——完整支持简体中文与英文，跟随系统语言自动切换。', en: '<strong>Bilingual</strong> — full support for English and Simplified Chinese, following your system language.' },
        'about.philosophy_h': { zh: '我们的理念', en: 'Our Philosophy' },
        'about.p1': { zh: '<strong>隐私优先：</strong>无账号、无数据收集、无广告——你的衣橱只属于你。', en: '<strong>Privacy first:</strong> no accounts, no data collection, no advertising — your wardrobe belongs to you alone.' },
        'about.p2': { zh: '<strong>简单：</strong>专注核心功能、不堆砌，为日常使用而设计。', en: '<strong>Simplicity:</strong> focused tools without bloat, designed for everyday use.' },
        'about.p3': { zh: '<strong>自主：</strong>数据保存在你的设备上，随时可以导出。', en: '<strong>Ownership:</strong> your data lives on your device and can be exported at any time.' },
        'about.legal_h': { zh: '法律条款', en: 'Legal' },
        'about.legal_p': { zh: '了解应用如何处理你的数据以及使用规则：', en: 'Learn more about how the App handles your data and the rules of use:' },
        'about.privacy_link': { zh: '隐私政策', en: 'Privacy Policy' },
        'about.terms_link': { zh: '服务条款', en: 'Terms of Service' },
        'about.contact_h': { zh: '联系我们', en: 'Contact Us' },
        'about.contact_p': { zh: '有问题、建议或反馈？欢迎随时联系：', en: 'Questions, suggestions, or feedback? We\'d love to hear from you:' },
        'about.footer': { zh: '© 2026 Wearo. 保留所有权利。', en: '&copy; 2026 Wearo. All rights reserved.' },

        /* ---------- privacy-policy.html ---------- */
        'privacy.title': { zh: '隐私政策 - Wearo', en: 'Privacy Policy - Wearo' },
        'privacy.h1': { zh: '隐私政策', en: 'Privacy Policy' },
        'privacy.updated': { zh: '最后更新：2026 年 8 月 10 日', en: 'Last Updated: August 10, 2026' },
        'privacy.intro_h': { zh: '引言', en: 'Introduction' },
        'privacy.intro_p1': { zh: '欢迎使用 <strong>Wearo</strong>（下称"本应用"），一款个人衣橱管理应用。我们尊重你的隐私并致力于保护你的个人数据。本隐私政策说明本应用如何处理信息、信息如何使用，以及你拥有的选择。', en: 'Welcome to <strong>Wearo</strong> (the "App"), a personal wardrobe management application. We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains what information the App handles, how it is used, and the choices you have.' },
        'privacy.intro_p2': { zh: '使用本应用即表示你同意本政策所述的做法。', en: 'By using the App, you agree to the practices described in this policy.' },
        'privacy.s1_h': { zh: '1. 我们收集的信息', en: '1. Information We Collect' },
        'privacy.s1_p': { zh: '<strong>本应用不会收集、传输或共享你的个人信息。</strong>你在应用中创建的所有衣橱数据——包括衣物、搭配、穿着记录、收藏和统计——<strong>仅保存在你的设备本地</strong>。我们无法访问这些数据，它们也不会被上传到任何服务器。', en: '<strong>The App does not collect, transmit, or share your personal information.</strong> All wardrobe data you create in the App — including clothing items, outfits, wear records, favorites, and statistics — is stored <strong>locally on your device only</strong>. We have no access to this data and it is never uploaded to any server.' },
        'privacy.s2_h': { zh: '2. 位置信息', en: '2. Location Information' },
        'privacy.s2_p': { zh: '本应用可能请求访问你的设备位置，<strong>仅用于获取当地天气</strong>，以改进今日穿搭推荐。请注意：', en: 'The App may request access to your device\'s location <strong>solely to fetch local weather conditions</strong>, which are used to improve today\'s outfit recommendation. Please note:' },
        'privacy.s2_l1': { zh: '位置权限是可选的。你可以在设备设置中拒绝，应用将继续按季节给出推荐。', en: 'Location permission is optional. You can deny it in your device settings, and the App will continue to work with season-based recommendations instead.' },
        'privacy.s2_l2': { zh: '你的位置仅用于查询当前气温，不会被存储、记录或与你的身份关联。', en: 'Your location is used only to query current temperature and is not stored, logged, or linked to your identity.' },
        'privacy.s3_h': { zh: '3. 第三方服务', en: '3. Third-Party Services' },
        'privacy.s3_p1': { zh: '本应用与以下第三方服务通信：', en: 'The App communicates with the following third-party service:' },
        'privacy.s3_l1': { zh: '<strong>Open-Meteo</strong>——用于获取你所在位置附近的实时气温。仅发送天气查询所需的坐标；不会共享任何个人账号数据、衣橱数据或标识符。详见 Open-Meteo 隐私条款：', en: '<strong>Open-Meteo</strong> — used to retrieve current weather temperature for your approximate location. Only the coordinates required for the weather query are sent; no personal account data, wardrobe data, or identifiers are shared. For details, see the Open-Meteo privacy policy at ' },
        'privacy.s3_p2': { zh: '本应用不包含任何广告 SDK，也不展示任何第三方广告。', en: 'The App contains no advertising SDKs and displays no third-party advertisements.' },
        'privacy.s4_h': { zh: '4. 数据存储与安全', en: '4. Data Storage &amp; Security' },
        'privacy.s4_p': { zh: '你的衣橱数据保存在设备的本地存储中，位于操作系统保护的沙盒区域。内置的备份功能会将数据导出为文件，由<strong>你</strong>自行选择保存或分享——我们永远不会收到这些文件。如果你删除本应用，所有本地数据将一并删除。', en: 'Your wardrobe data is saved in the App\'s local storage on your device, within the sandbox area protected by the operating system. The built-in backup feature exports data to a file that <strong>you</strong> choose to save or share — we never receive these files. If you delete the App, all locally stored data is removed with it.' },
        'privacy.s5_h': { zh: '5. 你的权利', en: '5. Your Rights' },
        'privacy.s5_p': { zh: '由于所有数据都在你的设备上，你拥有完全控制权：', en: 'Because all data resides on your device, you are in full control:' },
        'privacy.s5_l1': { zh: '<strong>访问与导出：</strong>随时使用备份功能导出你的数据。', en: '<strong>Access &amp; Export:</strong> use the backup feature to export your data at any time.' },
        'privacy.s5_l2': { zh: '<strong>修改：</strong>在应用内直接编辑或删除任何衣物或搭配。', en: '<strong>Modification:</strong> edit or delete any clothing item or outfit directly in the App.' },
        'privacy.s5_l3': { zh: '<strong>删除：</strong>卸载应用即永久删除所有相关数据。', en: '<strong>Erasure:</strong> uninstalling the App permanently deletes all associated data.' },
        'privacy.s5_l4': { zh: '<strong>权限：</strong>随时通过设备设置撤销位置访问权限。', en: '<strong>Permissions:</strong> revoke location access at any time via your device settings.' },
        'privacy.s6_h': { zh: '6. 儿童隐私', en: '6. Children\'s Privacy' },
        'privacy.s6_p': { zh: '本应用不会有意收集任何人（包括 13 岁以下儿童）的个人信息。由于不收集任何数据，本应用适合所有年龄段用户使用。', en: 'The App does not knowingly collect any personal information from anyone, including children under the age of 13. Since no data is collected, the App is safe for general audiences.' },
        'privacy.s7_h': { zh: '7. 政策变更', en: '7. Changes to This Policy' },
        'privacy.s7_p': { zh: '我们可能不定期更新本隐私政策。任何变更都会发布在本页并更新"最后更新"日期。重大变更也会在本应用的版本发布信息中注明。', en: 'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last Updated" date. Significant changes will also be noted in the App\'s release information.' },
        'privacy.s8_h': { zh: '8. 联系我们', en: '8. Contact Us' },
        'privacy.s8_p': { zh: '如果你对本隐私政策有任何疑问或顾虑，请联系我们：', en: 'If you have any questions or concerns about this Privacy Policy, please contact us at:' },
        'privacy.footer': { zh: '© 2026 Wearo. 保留所有权利。', en: '&copy; 2026 Wearo. All rights reserved.' },

        /* ---------- terms.html ---------- */
        'terms.title': { zh: '服务条款 - Wearo', en: 'Terms of Service - Wearo' },
        'terms.h1': { zh: '服务条款', en: 'Terms of Service' },
        'terms.updated': { zh: '最后更新：2026 年 8 月 10 日', en: 'Last Updated: August 10, 2026' },
        'terms.intro_h': { zh: '引言', en: 'Introduction' },
        'terms.intro_p': { zh: '欢迎使用 <strong>Wearo</strong>（下称"本应用"），一款个人衣橱管理应用。本服务条款（下称"条款"）约束你对本应用的访问与使用。下载、安装或使用本应用即表示你同意受本条款约束；如不同意，请勿使用本应用。', en: 'Welcome to <strong>Wearo</strong> (the "App"), a personal wardrobe management application. These Terms of Service ("Terms") govern your access to and use of the App. By downloading, installing, or using the App, you agree to be bound by these Terms. If you do not agree, please do not use the App.' },
        'terms.s1_h': { zh: '1. 使用许可', en: '1. License to Use' },
        'terms.s1_p1': { zh: '我们授予你有限的、非独占的、不可转让的、可撤销的许可，允许你在自己拥有或控制的设备上，按照本条款及适用的平台规则（如 Apple App Store 服务条款），出于个人非商业目的使用本应用。', en: 'We grant you a limited, non-exclusive, non-transferable, and revocable license to use the App for personal, non-commercial purposes on devices you own or control, in accordance with these Terms and the applicable platform rules (e.g., the Apple App Store Terms of Service).' },
        'terms.s1_p2': { zh: '你不得：', en: 'You may not:' },
        'terms.s1_l1': { zh: '复制、修改、分发、出售或出租本应用的任何部分；', en: 'Copy, modify, distribute, sell, or lease any part of the App;' },
        'terms.s1_l2': { zh: '对本应用进行反向工程、反编译或尝试提取源代码，适用法律允许的范围除外；', en: 'Reverse engineer, decompile, or attempt to extract the source code of the App, except to the extent permitted by applicable law;' },
        'terms.s1_l3': { zh: '将本应用或其内容用于任何非法目的。', en: 'Use the App or its contents for any unlawful purpose.' },
        'terms.s2_h': { zh: '2. 你的数据', en: '2. Your Data' },
        'terms.s2_p1': { zh: '你在应用中创建的全部内容——衣物、搭配、穿着记录、收藏和统计——都保存在你的设备本地，并且始终属于<strong>你的财产</strong>。我们不会访问、主张所有权，也不对其准确性承担责任。', en: 'All content you create in the App — clothing items, outfits, wear records, favorites, and statistics — is stored locally on your device and remains <strong>your property</strong>. We do not access, claim ownership of, or take responsibility for the accuracy of this content.' },
        'terms.s2_p2': { zh: '你负责自行维护数据备份。本应用提供备份导出功能，建议定期使用。对于因设备故障、操作系统更新、删除应用或其他任何原因造成的数据丢失，我们不承担责任。', en: 'You are responsible for maintaining backups of your data. The App provides a backup export feature; we recommend using it regularly. We are not liable for any data loss caused by device failure, operating system updates, app deletion, or any other cause.' },
        'terms.s3_h': { zh: '3. 可接受的使用', en: '3. Acceptable Use' },
        'terms.s3_p': { zh: '你同意仅按本应用的预期用途将其用于个人衣橱管理。你不得以任何方式：', en: 'You agree to use the App only as intended for personal wardrobe management. You must not use the App in any way that:' },
        'terms.s3_l1': { zh: '违反任何适用的法律法规；', en: 'Violates any applicable law or regulation;' },
        'terms.s3_l2': { zh: '侵犯任何第三方的权利；', en: 'Infringes the rights of any third party;' },
        'terms.s3_l3': { zh: '干扰或破坏本应用的完整性或性能。', en: 'Interferes with or disrupts the integrity or performance of the App.' },
        'terms.s4_h': { zh: '4. 更新与可用性', en: '4. Updates &amp; Availability' },
        'terms.s4_p': { zh: '我们可能不定期发布本应用的更新、改进或修改，某些功能可能变更或停止提供，恕不另行通知。由于维护、设备状况或我们无法控制的因素，本应用可能偶尔不可用。', en: 'We may release updates, improvements, or modifications to the App from time to time, and certain features may be changed or discontinued without notice. The App may occasionally be unavailable due to maintenance, device conditions, or factors beyond our control.' },
        'terms.s5_h': { zh: '5. 第三方服务', en: '5. Third-Party Services' },
        'terms.s5_p': { zh: '本应用集成 Open-Meteo 服务，为穿搭推荐提供天气信息。此类第三方服务由其各自运营方按"原样"提供，并受其自身条款约束。我们不对任何第三方内容的准确性、可用性或可靠性负责。', en: 'The App integrates the Open-Meteo service to provide weather information for outfit recommendations. Such third-party services are provided "as is" by their respective operators and are subject to their own terms. We are not responsible for the accuracy, availability, or reliability of any third-party content.' },
        'terms.s6_h': { zh: '6. 免责声明', en: '6. Disclaimer of Warranties' },
        'terms.s6_p': { zh: '本应用按"原样"和"可获得"的基础提供，不附带任何明示或暗示的保证，包括但不限于适销性、特定用途适用性和不侵权的保证。我们不保证本应用无错误、安全或不间断，也不保证穿搭推荐会符合你的期望。', en: 'THE APP IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APP WILL BE ERROR-FREE, SECURE, OR UNINTERRUPTED, OR THAT OUTFIT RECOMMENDATIONS WILL MEET YOUR EXPECTATIONS.' },
        'terms.s7_h': { zh: '7. 责任限制', en: '7. Limitation of Liability' },
        'terms.s7_p': { zh: '在适用法律允许的最大范围内，对于因使用本应用引起或与之相关的任何间接、附带、特殊或后果性损害，或任何数据、内容或利润的损失，我们不承担责任。我们的全部责任总额不超过你为本应用支付的金额（如有）。', en: 'TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, OR ANY LOSS OF DATA, CONTENT, OR PROFITS, ARISING OUT OF OR RELATED TO YOUR USE OF THE APP. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE APP, IF ANY.' },
        'terms.s8_h': { zh: '8. 终止', en: '8. Termination' },
        'terms.s8_p': { zh: '你可以随时从设备上删除本应用以终止本条款。如果你违反本条款，我们可能暂停或终止你的使用权。第 2、6、7、9 条在终止后继续有效。', en: 'You may terminate these Terms at any time by deleting the App from your device. We may suspend or terminate your right to use the App if you breach these Terms. Sections 2, 6, 7, and 9 shall survive any termination.' },
        'terms.s9_h': { zh: '9. 管辖法律', en: '9. Governing Law' },
        'terms.s9_p': { zh: '本条款受适用法律管辖并按其解释，不考虑法律冲突原则。因本条款或使用本应用引起的任何争议，应提交有管辖权的法院解决。', en: 'These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict-of-law principles. Any dispute arising from these Terms or your use of the App shall be resolved in the competent courts of the applicable jurisdiction.' },
        'terms.s10_h': { zh: '10. 条款变更', en: '10. Changes to These Terms' },
        'terms.s10_p': { zh: '我们可能不定期更新本条款。更新后的版本将发布在本页并修订"最后更新"日期。变更生效后你继续使用本应用，即视为接受修订后的条款。', en: 'We may update these Terms from time to time. The updated version will be posted on this page with a revised "Last Updated" date. Your continued use of the App after the changes take effect constitutes acceptance of the revised Terms.' },
        'terms.s11_h': { zh: '11. 联系我们', en: '11. Contact Us' },
        'terms.s11_p': { zh: '如果你对本条款有任何疑问，请联系我们：', en: 'If you have any questions about these Terms, please contact us at:' },
        'terms.footer': { zh: '© 2026 Wearo. 保留所有权利。', en: '&copy; 2026 Wearo. All rights reserved.' }
    };

    function detect() {
        try {
            var params = new URLSearchParams(window.location.search);
            var q = (params.get('lang') || '').toLowerCase();
            if (q.indexOf('zh') === 0) return 'zh';
            if (q.indexOf('en') === 0) return 'en';

            var saved = '';
            try { saved = window.localStorage.getItem('wearo-lang') || ''; } catch (e) {}
            if (saved === 'zh' || saved === 'en') return saved;

            var nav = (window.navigator.language || '').toLowerCase();
            return nav.indexOf('zh') === 0 ? 'zh' : 'en';
        } catch (e) {
            return 'en';
        }
    }

    function apply(lang) {
        if (lang !== 'zh') return; // 英文即页面默认内容，无需改动 DOM
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var entry = I18N[el.getAttribute('data-i18n')];
            if (entry && entry.zh != null) el.textContent = entry.zh;
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var entry = I18N[el.getAttribute('data-i18n-html')];
            if (entry && entry.zh != null) el.innerHTML = entry.zh;
        });
    }

    function buildSwitcher(lang) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'lang-switch';
        btn.textContent = (I18N['ui.lang_switch'] || {})[lang] || 'English';
        btn.addEventListener('click', function () {
            var next = lang === 'zh' ? 'en' : 'zh';
            try { window.localStorage.setItem('wearo-lang', next); } catch (e) {}
            // 若 URL 带有 ?lang= 参数，同步改写为新语言，避免刷新后手动切换被旧参数覆盖
            try {
                var url = new URL(window.location.href);
                if (url.searchParams.has('lang')) {
                    url.searchParams.set('lang', next);
                    window.history.replaceState(null, '', url);
                }
            } catch (e) {}
            window.location.reload();
        });
        document.body.appendChild(btn);
    }

    function init() {
        var lang = detect();
        document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
        apply(lang);
        var titleKey = document.body.getAttribute('data-i18n-title');
        if (titleKey && I18N[titleKey] && I18N[titleKey][lang]) {
            document.title = I18N[titleKey][lang];
        }
        buildSwitcher(lang);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
