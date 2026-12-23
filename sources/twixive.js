/* twixive.net：X(Twitter) 视频存档与排行榜，列表页 HTML 解析 + 详情页 MP4 直链。 */
Park.register({
  i18n: {
    'zh-Hant': {
      'X 视频存档与排行榜，支持最新、热门趋势与作者主页': 'X 影片存檔與排行榜，支援最新、熱門趨勢與作者主頁',
      '最新': '最新',
      '24 小时榜': '24 小時榜',
      '3 日榜': '3 日榜',
      '7 日榜': '7 日榜',
      '热门趋势': '熱門趨勢',
      '作者用户名（如 hanyantai）': '作者使用者名稱（如 hanyantai）',
    },
    ja: {
      'X 视频存档与排行榜，支持最新、热门趋势与作者主页': 'X 動画アーカイブとランキング。新着・トレンド・ユーザーページ対応',
      '最新': '新着',
      '24 小时榜': '24時間ランキング',
      '3 日榜': '3日ランキング',
      '7 日榜': '7日ランキング',
      '热门趋势': 'トレンド',
      '作者用户名（如 hanyantai）': 'ユーザー名（例: hanyantai）',
    },
    ko: {
      'X 视频存档与排行榜，支持最新、热门趋势与作者主页': 'X 영상 아카이브와 랭킹. 최신·트렌드·작성자 페이지',
      '最新': '최신',
      '24 小时榜': '24시간 순위',
      '3 日榜': '3일 순위',
      '7 日榜': '7일 순위',
      '热门趋势': '트렌드',
      '作者用户名（如 hanyantai）': '작성자 아이디(예: hanyantai)',
    },
    en: {
      'X 视频存档与排行榜，支持最新、热门趋势与作者主页': 'X video archive and rankings, with latest, trends and author pages',
      '最新': 'Latest',
      '24 小时榜': '24h ranking',
      '3 日榜': '3-day ranking',
      '7 日榜': '7-day ranking',
      '热门趋势': 'Trending',
      '作者用户名（如 hanyantai）': 'Author username (e.g. hanyantai)',
    },
    es: {
      'X 视频存档与排行榜，支持最新、热门趋势与作者主页': 'Archivo y rankings de vídeos de X, con lo último, tendencias y páginas de autor',
      '最新': 'Recientes',
      '24 小时榜': 'Ranking 24 h',
      '3 日榜': 'Ranking 3 días',
      '7 日榜': 'Ranking 7 días',
      '热门趋势': 'Tendencias',
      '作者用户名（如 hanyantai）': 'Usuario del autor (p. ej. hanyantai)',
    },
    ru: {
      'X 视频存档与排行榜，支持最新、热门趋势与作者主页': 'Архив и рейтинги видео X: новинки, тренды и страницы авторов',
      '最新': 'Новые',
      '24 小时榜': 'Топ за 24 ч',
      '3 日榜': 'Топ за 3 дня',
      '7 日榜': 'Топ за 7 дней',
      '热门趋势': 'В тренде',
      '作者用户名（如 hanyantai）': 'Имя автора (напр. hanyantai)',
    },
    ar: {
      'X 视频存档与排行榜，支持最新、热门趋势与作者主页': 'أرشيف وترتيب فيديوهات X مع الأحدث والرائج وصفحات المؤلفين',
      '最新': 'الأحدث',
      '24 小时榜': 'ترتيب 24 ساعة',
      '3 日榜': 'ترتيب 3 أيام',
      '7 日榜': 'ترتيب 7 أيام',
      '热门趋势': 'الرائج',
      '作者用户名（如 hanyantai）': 'اسم المستخدم (مثل hanyantai)',
    },
  },

  key: 'twixive',
  name: 'TwiXive',
  version: '0.0.2',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'adult',
  language: 'ja',
  color: '#0F172A',
  homepage: 'https://twixive.net/',
  description: 'X 视频存档与排行榜，支持最新、热门趋势与作者主页',
  domains: ['twixive.net'],
  linkPatterns: [
    'twixive\\.net/video/(\\d{5,30})',
    'twixive\\.net/user/([A-Za-z0-9_]{1,30})',
  ],
  idPattern: '^\\d{5,30}$',
  network: { mode: 'native', vpnHint: true },
  media: {
    mode: 'native',
    scope: 'session',
    origin: 'https://twixive.net',
    referrerDomains: ['x.com', 'twitter.com', 't.co'],
  },
  imageNetwork: {
    mode: 'browser',
    origin: 'https://twixive.net',
    domains: ['pbs.twimg.com', 'video.twimg.com', 'twimg.com', 'assets.twixive.net'],
  },
  imageHeaders: { Referer: 'https://twixive.net/' },

  defaultFeed: 'rank24h',
  feeds: [
    { key: 'rank24h', label: '24 小时榜' },
    { key: 'rank3d', label: '3 日榜' },
    { key: 'rank7d', label: '7 日榜' },
    { key: 'new', label: '最新' },
    { key: 'trend', label: '热门趋势' },
  ],
  searchHint: '作者用户名（如 hanyantai）',

  BASE: 'https://twixive.net',
  MEDIA_HEADERS: { Referer: 'https://x.com/' },

  validId(value) {
    const id = String(value || '').trim();
    if (!/^\d{5,30}$/.test(id)) {
      throw Park.error('NOT_FOUND', '视频编号无效');
    }
    return id;
  },

  abs(url) {
    const raw = String(url || '').trim().replace(/&amp;/g, '&');
    if (!raw) return '';
    if (/^https?:\/\//i.test(raw)) return raw;
    if (raw.startsWith('//')) return 'https:' + raw;
    if (raw.startsWith('/')) return this.BASE + raw;
    return raw;
  },

  normalizeCover(url) {
    let u = this.abs(url);
    if (!u) return '';
    try {
      const parsed = new URL(u);
      if (!parsed.hostname.endsWith('twimg.com')) return u;
      let path = parsed.pathname;
      if (!/\.(jpg|jpeg|png|webp)$/i.test(path)) path = path + '.jpg';
      parsed.pathname = path;
      if (!parsed.searchParams.get('format')) parsed.searchParams.set('format', 'jpg');
      if (!parsed.searchParams.get('name')) parsed.searchParams.set('name', 'small');
      return parsed.toString();
    } catch (_) {
      if (/twimg\.com\/[^?]+$/i.test(u) && !/\.(jpg|jpeg|png|webp)(\?|$)/i.test(u)) return u + '.jpg';
      return u;
    }
  },

  async fetchHtml(path) {
    const url = path.startsWith('http') ? path : this.BASE + path;
    const res = await this.http.get(url, {
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'Accept-Language': 'ja,en;q=0.8,zh-CN;q=0.7',
      },
      timeout: 30000,
    });
    if (!res.ok) {
      throw Park.error('HTTP', 'TwiXive 请求失败', { status: res.status });
    }
    const html = String(res.body || res.text || '');
    if (!html) throw Park.error('PARSE', 'TwiXive 返回空页面');
    return html;
  },

  feedPath(key) {
    switch (String(key || 'rank24h')) {
      case 'rank3d':
        return '/ranking/3days';
      case 'rank7d':
        return '/ranking/7days';
      case 'new':
        return '/new';
      case 'trend':
        return '/trend/videos';
      case 'rank24h':
      default:
        return '/ranking/24h';
    }
  },

  mediaMaps(html) {
    const mp4 = Object.create(null);
    const thumb = Object.create(null);
    const text = String(html || '');
    for (const m of text.matchAll(
      /https:\/\/video\.twimg\.com\/(?:amplify_video|ext_tw_video)\/(\d+)\/(?:vid|pu)\/[^"'\\\s<>]+/g,
    )) {
      if (!mp4[m[1]]) mp4[m[1]] = this.abs(m[0]);
    }
    for (const m of text.matchAll(
      /https:\/\/pbs\.twimg\.com\/(?:amplify_video_thumb|ext_tw_video_thumb)\/(\d+)\/img\/[^"'?\\\s<>]+/g,
    )) {
      if (!thumb[m[1]]) thumb[m[1]] = this.normalizeCover(m[0]);
    }
    return { mp4, thumb };
  },

  aspectFromUrl(url) {
    const m = String(url || '').match(/\/(\d{2,4})x(\d{2,4})\//);
    if (!m) return 9 / 16;
    const w = Number(m[1]);
    const h = Number(m[2]);
    if (!w || !h) return 9 / 16;
    return w / h;
  },

  qualityFromUrl(url) {
    const m = String(url || '').match(/\/(\d{2,4})x(\d{2,4})\//);
    if (!m) return 0;
    return Number(m[2]) || Number(m[1]) || 0;
  },

  parseListHtml(html) {
    const { mp4, thumb } = this.mediaMaps(html);
    const text = String(html || '');
    const items = [];
    const seen = new Set();

    // 按卡片标记切块，避免复杂回溯正则在部分运行时不匹配
    const parts = text.split('data-video-card-id="');
    for (let i = 1; i < parts.length; i++) {
      const chunk = parts[i];
      const idMatch = chunk.match(/^(\d{5,30})"/);
      if (!idMatch) continue;
      const id = idMatch[1];
      if (seen.has(id)) continue;
      const block = chunk.slice(0, 2500);
      const user =
        (block.match(/href="\/user\/([^"]+)"/) || [])[1] ||
        (block.match(/alt="([^"]+)"/) || [])[1] ||
        '';
      const cover = this.normalizeCover(
        thumb[id] ||
        (block.match(/src="(https:\/\/pbs\.twimg\.com[^"]+)"/) || [])[1] ||
        '',
      );
      const mediaUrl = mp4[id] || '';
      const handle = String(user || '').replace(/^@/, '');
      const title = handle ? `@${handle}` : id;
      seen.add(id);
      items.push({
        id,
        title,
        subtitle: handle || undefined,
        cover,
        coverAspect: this.aspectFromUrl(mediaUrl) || 9 / 16,
        authors: handle ? [handle] : undefined,
        uploader: handle || undefined,
        url: `${this.BASE}/video/${id}`,
        mediaKind: 'video',
      });
    }

    // 回退：仅有媒体地图时仍返回可播条目
    if (!items.length) {
      for (const id of Object.keys(mp4)) {
        if (seen.has(id)) continue;
        seen.add(id);
        items.push({
          id,
          title: id,
          cover: this.normalizeCover(thumb[id] || ''),
          coverAspect: this.aspectFromUrl(mp4[id]),
          url: `${this.BASE}/video/${id}`,
          mediaKind: 'video',
        });
      }
    }

    if (!items.length) this.log({ code: 'UPSTREAM_EMPTY' });
    // 榜单/最新首屏约 50 条，公开 ?page= 不分页
    return { items, page: 1, hasNext: false };
  },

  async feed(key) {
    const path = this.feedPath(key);
    const html = await this.fetchHtml(path);
    return this.parseListHtml(html);
  },

  normalizeHandle(keyword) {
    let s = String(keyword || '').trim();
    s = s.replace(/^@/, '');
    s = s.replace(/^https?:\/\/(www\.)?(twitter|x)\.com\//i, '');
    s = s.replace(/^https?:\/\/twixive\.net\/user\//i, '');
    s = s.split(/[/?#]/)[0];
    s = s.replace(/[^A-Za-z0-9_]/g, '');
    if (!/^[A-Za-z0-9_]{1,30}$/.test(s)) {
      throw Park.error('INVALID_ARGUMENT', '请输入作者用户名，例如 hanyantai');
    }
    return s;
  },

  async search({ keyword }) {
    const handle = this.normalizeHandle(keyword);
    const html = await this.fetchHtml(`/user/${encodeURIComponent(handle)}`);
    const result = this.parseListHtml(html);
    // 用户页卡片结构可能不同，补充 data-video-card-id 扫描
    if (!result.items.length) {
      const ids = [...String(html).matchAll(/data-video-card-id="(\d+)"/g)].map((m) => m[1]);
      const { mp4, thumb } = this.mediaMaps(html);
      const items = [];
      const seen = new Set();
      for (const id of ids) {
        if (seen.has(id)) continue;
        seen.add(id);
        items.push({
          id,
          title: `@${handle}`,
          subtitle: handle,
          cover: this.normalizeCover(thumb[id] || ''),
          coverAspect: this.aspectFromUrl(mp4[id] || ''),
          authors: [handle],
          uploader: handle,
          url: `${this.BASE}/video/${id}`,
          mediaKind: 'video',
        });
      }
      if (!items.length) this.log({ code: 'UPSTREAM_EMPTY' });
      return { items, page: 1, hasNext: false };
    }
    return result;
  },

  parseDetail(html, id) {
    const text = String(html || '');
    const videoSrc =
      this.abs((text.match(/<video[^>]+src="([^"]+)"/i) || [])[1] || '') ||
      this.abs((text.match(/https:\/\/video\.twimg\.com\/(?:amplify_video|ext_tw_video)\/\d+\/[^"'\\\s<>]+/) || [])[0] || '');
    const poster = this.normalizeCover(
      (text.match(/<video[^>]+poster="([^"]+)"/i) || [])[1] ||
      (text.match(/data-watch-thumbnail="[^"]*"[\s\S]{0,200}?src="(https:\/\/pbs\.twimg\.com[^"]+)"/) || [])[1] ||
      (text.match(/https:\/\/pbs\.twimg\.com\/(?:amplify_video_thumb|ext_tw_video_thumb)\/\d+\/img\/[^"\'?\\\s<>]+/) || [])[0] ||
      '',
    );

    let handle =
      (text.match(/authorHandle\\?":\\?"([A-Za-z0-9_]+)"/) || [])[1] ||
      (text.match(/href="\/user\/([A-Za-z0-9_]+)"/) || [])[1] ||
      '';
    const h1 = (text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '';
    const h1Text = String(h1).replace(/<[^>]+>/g, '').trim();
    if (!handle) {
      const m = h1Text.match(/@([A-Za-z0-9_]+)/);
      if (m) handle = m[1];
    }
    const title = handle ? `@${handle}` : h1Text || id;
    const authorName =
      (text.match(/authorName\\?":\\?"((?:\\.|[^"\\])*)"/) || [])[1] ||
      '';

    return {
      id,
      title,
      subtitle: authorName || handle || undefined,
      cover: poster,
      coverAspect: this.aspectFromUrl(videoSrc) || 9 / 16,
      authors: handle ? [handle] : undefined,
      uploader: handle || undefined,
      url: `${this.BASE}/video/${id}`,
      mediaKind: 'video',
      chapters: null,
      description: handle ? `https://x.com/${handle}` : undefined,
      _mediaUrl: videoSrc,
    };
  },

  async detail(value) {
    const id = this.validId(value);
    const html = await this.fetchHtml(`/video/${encodeURIComponent(id)}`);
    const item = this.parseDetail(html, id);
    delete item._mediaUrl;
    return item;
  },

  async videos(value) {
    const id = this.validId(value);
    const html = await this.fetchHtml(`/video/${encodeURIComponent(id)}`);
    const item = this.parseDetail(html, id);
    let url = item._mediaUrl || '';
    if (!url) {
      const maps = this.mediaMaps(html);
      url = maps.mp4[id] || '';
    }
    if (!/^https:\/\//i.test(url)) {
      throw Park.error('UNSUPPORTED', '此视频没有可用的播放地址');
    }
    const quality = this.qualityFromUrl(url);
    return [{
      url,
      format: 'mp4',
      label: quality ? `${quality}P` : '默认',
      quality,
      preferred: true,
      headers: { ...this.MEDIA_HEADERS },
    }];
  },
});
