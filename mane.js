const WEATHER_SVG = {
    0: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="3.2"/><path d="M8 16a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 17.5 20H9a3 3 0 0 1-1-5.9"/></svg>',
    2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 16.5 20H8a3 3 0 0 1-1-5.9"/><circle cx="9" cy="9" r="2.5"/></svg>',
    3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16a5 5 0 0 1 9.5-2.2A3.5 3.5 0 0 1 16.5 21H7a3.5 3.5 0 0 1-1-6.85"/></svg>',
    45: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 18H7a3 3 0 0 1-1-5.85"/><path d="M5 20h6M7 22h8"/></svg>',
    48: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 18H7a3 3 0 0 1-1-5.85"/><path d="M6 20c1 .8 2 .8 3 0s2-.8 3 0"/></svg>',
    61: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 17H7a3 3 0 0 1-1-5.85"/><path d="M9 18.5v3M12 18v3.5M15 18.5v3"/></svg>',
    63: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 16.5H7a3 3 0 0 1-1-5.85"/><path d="M8 18v3.5M12 17.5v4M16 18v3.5"/></svg>',
    65: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 16H7a3 3 0 0 1-1-5.85"/><path d="M8 17.5v4M12 17v4.5M16 17.5v4"/></svg>',
    71: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 17H7a3 3 0 0 1-1-5.85"/><path d="M9 19.5l.5-1.5.5 1.5-.5 1.5zm5-1l.5-1.5.5 1.5-.5 1.5z"/></svg>',
    73: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 16.5H7a3 3 0 0 1-1-5.85"/><path d="M8.5 18.5l.5-1.5.5 1.5-.5 1.5zm4-1l.5-1.5.5 1.5-.5 1.5zm-2 2.5l.4-1.2.4 1.2-.4 1.2z"/></svg>',
    75: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 16H7a3 3 0 0 1-1-5.85"/><path d="M8 18l.5-1.6.5 1.6-.5 1.6zm5-.5l.5-1.6.5 1.6-.5 1.6zm-2.5 2l.4-1.3.4 1.3-.4 1.3z"/></svg>',
    80: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 17H7a3 3 0 0 1-1-5.85"/><path d="M9 18.5l-1 2.5M12 18l-1 3M15 18.5l-1 2.5"/></svg>',
    81: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 16.5H7a3 3 0 0 1-1-5.85"/><path d="M8 18l-1.2 3M12 17.5l-1.2 3.5M16 18l-1.2 3"/></svg>',
    85: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 17H7a3 3 0 0 1-1-5.85"/><path d="M9 19.5l.5-1.5.5 1.5-.5 1.5zm5-1l.5-1.5.5 1.5-.5 1.5z"/></svg>',
    95: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 16H7a3 3 0 0 1-1-5.85"/><path d="M13 14l-2 4h2.5L11.5 22"/></svg>',
    96: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 16H7a3 3 0 0 1-1-5.85"/><path d="M13 14l-2 4h2.5L11.5 22"/><circle cx="17" cy="19" r="1.2"/></svg>'
};

function weatherSvg(code) {
    if (WEATHER_SVG[code]) return WEATHER_SVG[code];
    if (code <= 3) return WEATHER_SVG[3];
    if (code === 48) return WEATHER_SVG[48];
    if (code >= 51 && code <= 55) return WEATHER_SVG[61];
    if (code >= 56 && code <= 67) return WEATHER_SVG[63];
    if (code >= 71 && code <= 77) return WEATHER_SVG[71];
    if (code >= 80 && code <= 82) return WEATHER_SVG[81];
    if (code >= 85 && code <= 86) return WEATHER_SVG[85];
    if (code >= 95) return WEATHER_SVG[95];
    return WEATHER_SVG[3];
}

function getMockWeather() {
    const now = new Date();
    const hourlyTimes = [], hourlyTemps = [], hourlyCodes = [], hourlyVis = [];
    for (let i = 0; i < 48; i++) {
        const t = new Date(now.getTime() + i * 3600000);
        const pad = n => String(n).padStart(2, '0');
        hourlyTimes.push(t.getFullYear() + '-' + pad(t.getMonth()+1) + '-' + pad(t.getDate()) + 'T' + pad(t.getHours()) + ':00');
        hourlyTemps.push(Math.round(-3 + Math.random() * 5));
        hourlyCodes.push([3, 3, 2, 61, 71, 3][i % 6]);
        hourlyVis.push(8000 + Math.floor(Math.random() * 5000));
    }
    const dailyTimes = [], dailyMax = [], dailyMin = [], dailyCodes = [], dailyPrecip = [], dailyWind = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(now.getTime() + i * 86400000);
        const pad = n => String(n).padStart(2, '0');
        dailyTimes.push(d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()));
        dailyMax.push(Math.round(-1 + Math.random() * 5));
        dailyMin.push(Math.round(-6 + Math.random() * 3));
        dailyCodes.push([3, 71, 3, 61, 3, 45, 2][i % 7]);
        dailyPrecip.push(Math.floor(Math.random() * 80));
        dailyWind.push(3 + Math.floor(Math.random() * 5));
    }
    return {
        current: { time: hourlyTimes[0], temperature_2m: -3, relative_humidity_2m: 84, apparent_temperature: -8, weather_code: 3, wind_speed_10m: 4 },
        hourly: { time: hourlyTimes, temperature_2m: hourlyTemps, weather_code: hourlyCodes, visibility: hourlyVis },
        daily: { time: dailyTimes, temperature_2m_max: dailyMax, temperature_2m_min: dailyMin, weather_code: dailyCodes, precipitation_probability_max: dailyPrecip, wind_speed_10m_max: dailyWind }
    };
}

const state = {
    city: { name: 'Санкт-Петербург', country: 'Россия', lat: 59.93, lon: 30.33 },
    weather: null,
    loading: true,
    loadingMessage: 'Загрузка...',
    error: null,
    lastUpdate: null,
    isDemo: false,
    apiSource: '—',
    tab: 'today',
    expandedDay: null,
    searchOpen: false
};

const CACHE_KEY = 'weather_cache';
const CACHE_DURATION = 15 * 60 * 1000;

function getCachedWeather() {
    try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (!cached) return null;
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_DURATION) return data;
    } catch (e) {}
    return null;
}
function setCachedWeather(data) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() })); } catch (e) {}
}

function fetchWithTimeout(url, timeoutMs) {
    return new Promise((resolve, reject) => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => { controller.abort(); reject(new Error('Таймаут ' + timeoutMs + 'мс')); }, timeoutMs);
        fetch(url, { signal: controller.signal })
            .then(r => { clearTimeout(timeoutId); if (!r.ok) reject(new Error('HTTP ' + r.status)); else resolve(r); })
            .catch(err => { clearTimeout(timeoutId); reject(err); });
    });
}

async function reverseGeocode(lat, lon) {
    try {
        const r = await fetchWithTimeout(
            `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&language=ru&count=5`, 6000
        );
        const data = await r.json();
        const results = data.results || [];
        const preferred = results.find(x => x.feature_code && ['PPLA','PPLA2','PPLA3','PPLC','PPL'].includes(x.feature_code))
            || results[0];
        if (preferred) {
            return {
                name: preferred.name,
                country: preferred.country || '',
                lat: preferred.latitude || lat,
                lon: preferred.longitude || lon
            };
        }
    } catch (e) {}
    try {
        const r = await fetchWithTimeout(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=ru&zoom=10`, 6000
        );
        const data = await r.json();
        const a = data.address || {};
        const name = a.city || a.town || a.municipality || a.village || a.county || data.name;
        if (name) {
            return {
                name,
                country: a.country || '',
                lat: parseFloat(data.lat) || lat,
                lon: parseFloat(data.lon) || lon
            };
        }
    } catch (e) {}
    return { name: 'Моё местоположение', country: '', lat, lon };
}

async function getCityByIP() {
    const browserGeo = await new Promise((resolve) => {
        if (!navigator.geolocation) { resolve(null); return; }
        navigator.geolocation.getCurrentPosition(
            (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
            () => resolve(null),
            { timeout: 10000, maximumAge: 60000, enableHighAccuracy: true }
        );
    });

    if (browserGeo) {
        const city = await reverseGeocode(browserGeo.lat, browserGeo.lon);
        try { localStorage.setItem('geo_cache', JSON.stringify({ data: city, timestamp: Date.now() })); } catch (e) {}
        return city;
    }
    const cachedGeo = localStorage.getItem('geo_cache');
    if (cachedGeo) {
        try {
            const { data, timestamp } = JSON.parse(cachedGeo);
            if (Date.now() - timestamp < 6 * 60 * 60 * 1000) return data;
        } catch (e) {}
    }
    const services = [
        { url: 'https://ipapi.co/json/', parse: d => d.latitude && !d.error ? { lat: d.latitude, lon: d.longitude } : null },
        { url: 'https://ipwho.is/', parse: d => d.success !== false && d.latitude ? { lat: d.latitude, lon: d.longitude } : null },
        { url: 'https://get.geojs.io/v1/ip/geo.json', parse: d => d.latitude ? { lat: parseFloat(d.latitude), lon: parseFloat(d.longitude) } : null },
        { url: 'https://ipinfo.io/json', parse: d => { if (!d.loc) return null; const [lat, lon] = d.loc.split(',').map(Number); return { lat, lon }; } }
    ];
    for (const svc of services) {
        try {
            const r = await fetchWithTimeout(svc.url, 5000);
            const data = await r.json();
            const coords = svc.parse(data);
            if (coords) {
                const city = await reverseGeocode(coords.lat, coords.lon);
                try { localStorage.setItem('geo_cache', JSON.stringify({ data: city, timestamp: Date.now() })); } catch (e) {}
                return city;
            }
        } catch (e) {}
    }
    return null;
}

async function fetchOpenMeteo(lat, lon, attempt = 1) {
    if (typeof lat !== 'number' || isNaN(lat)) throw new Error('Некорректные координаты');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=auto&forecast_days=7&wind_speed_unit=ms`;
    try {
        const response = await fetchWithTimeout(url, 15000);
        const data = await response.json();
        if (!data.current || !data.daily) throw new Error('Пустой ответ');
        return { data, source: 'Open-Meteo' };
    } catch (e) {
        if (attempt < 2) { await new Promise(r => setTimeout(r, 1000)); return fetchOpenMeteo(lat, lon, attempt + 1); }
        throw e;
    }
}

function mapWttrCode(code) {
    const c = parseInt(code);
    if (c === 113) return 0;
    if (c === 116) return 1;
    if (c === 119 || c === 122) return 3;
    if (c === 143 || c === 248 || c === 260) return 45;
    if (c >= 176 && c <= 266) return 61;
    if (c >= 281 && c <= 314) return 66;
    if (c >= 317 && c <= 350) return 71;
    if (c >= 353 && c <= 359) return 80;
    if (c >= 362 && c <= 377) return 85;
    if (c >= 386) return 95;
    return 3;
}

async function fetchWttrIn(cityName, attempt = 1) {
    const url = `https://wttr.in/${encodeURIComponent(cityName)}?format=j1&lang=ru`;
    try {
        const response = await fetchWithTimeout(url, 10000);
        const data = await response.json();
        if (!data.current_condition?.[0]) throw new Error('Пустой wttr.in');
        const current = data.current_condition[0];
        const weatherCode = mapWttrCode(current.weatherCode);
        const hourlyTimes = [], hourlyTemps = [], hourlyCodes = [], hourlyVis = [];
        if (data.weather) {
            data.weather.forEach(day => {
                (day.hourly || []).forEach(h => {
                    const hour = String(Math.floor(parseInt(h.time) / 100)).padStart(2, '0');
                    hourlyTimes.push(day.date + 'T' + hour + ':00');
                    hourlyTemps.push(parseInt(h.tempC));
                    hourlyCodes.push(mapWttrCode(h.weatherCode));
                    hourlyVis.push((parseInt(h.visibility) || 10) * 1000);
                });
            });
        }
        const dailyTimes = [], dailyMax = [], dailyMin = [], dailyCodes = [], dailyPrecip = [], dailyWind = [];
        (data.weather || []).forEach(day => {
            dailyTimes.push(day.date);
            dailyMax.push(parseInt(day.maxtempC));
            dailyMin.push(parseInt(day.mintempC));
            dailyCodes.push(mapWttrCode(day.hourly?.[4]?.weatherCode || day.hourly?.[0]?.weatherCode));
            dailyPrecip.push(parseInt(day.hourly?.[4]?.chanceofrain) || 0);
            dailyWind.push((parseInt(day.maxwindKmph) || 0) / 3.6);
        });
        return {
            data: {
                current: {
                    time: new Date().toISOString().slice(0, 13) + ':00',
                    temperature_2m: parseInt(current.temp_C),
                    relative_humidity_2m: parseInt(current.humidity),
                    apparent_temperature: parseInt(current.FeelsLikeC),
                    weather_code: weatherCode,
                    wind_speed_10m: parseInt(current.windspeedKmph) / 3.6
                },
                hourly: {
                    time: hourlyTimes.length ? hourlyTimes : [new Date().toISOString().slice(0, 13) + ':00'],
                    temperature_2m: hourlyTemps.length ? hourlyTemps : [parseInt(current.temp_C)],
                    weather_code: hourlyCodes.length ? hourlyCodes : [weatherCode],
                    visibility: hourlyVis.length ? hourlyVis : [10000]
                },
                daily: {
                    time: dailyTimes, temperature_2m_max: dailyMax, temperature_2m_min: dailyMin,
                    weather_code: dailyCodes, precipitation_probability_max: dailyPrecip, wind_speed_10m_max: dailyWind
                }
            },
            source: 'wttr.in'
        };
    } catch (e) {
        if (attempt < 2) { await new Promise(r => setTimeout(r, 800)); return fetchWttrIn(cityName, attempt + 1); }
        throw e;
    }
}

async function loadWeather() {
    state.loading = true;
    state.error = null;
    render();
    let apiResult = null, lastError = null;
    try {
        apiResult = await fetchOpenMeteo(state.city.lat, state.city.lon);
    } catch (e) {
        lastError = e;
        try { apiResult = await fetchWttrIn(state.city.name); } catch (e2) { lastError = e2; }
    }
    if (apiResult) {
        state.weather = apiResult.data;
        state.apiSource = apiResult.source;
        state.isDemo = false;
        state.lastUpdate = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        setCachedWeather(apiResult.data);
    } else {
        const cached = getCachedWeather();
        if (cached) {
            state.weather = cached;
            state.apiSource = 'кэш';
            state.isDemo = false;
            state.lastUpdate = 'кэш';
            state.error = 'Не удалось обновить: ' + (lastError?.message || 'нет связи');
        } else {
            state.weather = getMockWeather();
            state.apiSource = 'демо';
            state.isDemo = true;
            state.lastUpdate = 'демо';
            state.error = 'API недоступен';
        }
    }
    try { localStorage.setItem('weather_city', JSON.stringify(state.city)); } catch (e) {}
    state.loading = false;
    render();
}

function render() {
    const el = document.getElementById('content');
    if (!el) return;
    if (state.tab === 'today') el.innerHTML = renderToday();
    else if (state.tab === 'forecast') el.innerHTML = renderForecast();
    else if (state.tab === 'rain') el.innerHTML = renderRainMap();
    if (state.tab === 'today') bindHourlyScroll();
    if (state.searchOpen) {
        const panel = document.getElementById('searchPanel');
        const loc = document.getElementById('locationBar');
        if (panel) panel.classList.add('open');
        if (loc) loc.classList.add('open');
        const inp = document.getElementById('searchInput');
        if (inp) {
            inp.focus();
            bindSearchInput();
        }
    }
}
function getHourlySlice(hourly, currentTime) {
    if (!hourly?.time?.length) return [];
    let startIdx = 0;
    if (currentTime) {
        const idx = hourly.time.findIndex(t => t >= currentTime);
        startIdx = idx >= 0 ? idx : 0;
    } else {
        const now = new Date();
        const pad = n => String(n).padStart(2, '0');
        const todayStr = now.getFullYear() + '-' + pad(now.getMonth()+1) + '-' + pad(now.getDate());
        const curH = now.getHours();
        for (let i = 0; i < hourly.time.length; i++) {
            const t = hourly.time[i];
            if (t.includes('T')) {
                const day = t.slice(0, 10);
                const hour = parseInt(t.slice(11, 13), 10);
                if (day < todayStr) continue;
                if (day === todayStr && hour < curH) continue;
                startIdx = i;
                break;
            }
        }
    }
    const items = [];
    for (let i = startIdx; i < hourly.time.length && items.length < 28; i++) {
        items.push({
            time: hourly.time[i],
            temp: hourly.temperature_2m[i],
            code: hourly.weather_code[i],
            vis: hourly.visibility ? hourly.visibility[i] : null
        });
    }
    return items;
}

function formatHourLabel(timeStr, index) {
    if (index === 0) return 'Сейчас';
    if (timeStr.includes('T')) return timeStr.slice(11, 16);
    const h = parseInt(timeStr, 10);
    if (!isNaN(h)) return String(h).padStart(2, '0') + ':00';
    return timeStr;
}

function renderLocationBlock() {
    return '<div class="location-wrap">' +
        '<div class="location' + (state.searchOpen ? ' open' : '') + '" id="locationBar" onclick="toggleSearch(event)">' +
        '<svg class="pin" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>' +
        '<span class="location-name">' + escapeHtml(state.city.name) + '</span>' +
        '<svg class="location-chevron" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>' +
        '</div>' +
        '<div class="search-panel' + (state.searchOpen ? ' open' : '') + '" id="searchPanel" onclick="event.stopPropagation()">' +
        '<div class="search-box">' +
        '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>' +
        '<input type="text" id="searchInput" placeholder="Введите название города" autocomplete="off">' +
        '</div>' +
        '<div class="search-hint">Подходящие города</div>' +
        '<div id="searchResults"></div>' +
        '<div class="saved-info"><div class="saved-label">Сохранённый город</div><div class="saved-city">' + escapeHtml(state.city.name) + '</div></div>' +
        '</div></div>';
}

function renderToday() {
    if (state.loading && !state.weather) {
        return '<div class="center-msg"><div class="spinner"></div><div>' + state.loadingMessage + '</div></div>';
    }
    if (!state.weather) {
        return '<div class="center-msg"><div style="font-size:40px">🌧️</div><div style="font-weight:700">Ошибка</div><div style="color:#9B8FB8;font-size:13px">' +
            (state.error || 'Нет данных') + '</div><button class="btn-primary" onclick="loadWeather()">Повторить</button></div>';
    }
    const { current, hourly, daily } = state.weather;
    const dateText = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
    const hours = getHourlySlice(hourly, current.time);
    const visKm = hours[0]?.vis ? Math.round(hours[0].vis / 1000) + ' км' : '—';

    let errorBanner = state.error && !state.loading
        ? '<div class="error-banner">⚠️ ' + state.error + '</div>' : '';

    let hourlyHtml = hours.map((h, i) =>
        '<div class="hour-item">' +
        '<div class="hour-time">' + formatHourLabel(h.time, i) + '</div>' +
        '<div class="hour-icon">' + weatherSvg(h.code) + '</div>' +
        '<div class="hour-temp">' + fmtTemp(h.temp) + '</div></div>'
    ).join('');

    const dailyPreview = daily.time.slice(0, 7).map((d, i) =>
        '<div class="daily-item">' +
        '<div class="day-name">' + dayLabel(d, i) + '</div>' +
        '<div class="day-icon">' + weatherSvg(daily.weather_code[i]) + '</div>' +
        '<div class="day-desc">' + weatherText(daily.weather_code[i]) + '</div>' +
        '<div class="day-temps"><span>' + fmtTemp(daily.temperature_2m_max[i]) + '</span><span class="temp-low">' + fmtTemp(daily.temperature_2m_min[i]) + '</span></div></div>'
    ).join('');

    return errorBanner +
        '<div class="header">' +
        '<div><div class="greeting-title">Добро пожаловать</div><div class="greeting-sub">Ваш прогноз на сегодня</div></div>' +
        '<button class="refresh-btn' + (state.loading ? ' spinning' : '') + '" onclick="loadWeather()">' +
        '<svg viewBox="0 0 24 24"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>' +
        '</button></div>' +
        renderLocationBlock() +
        '<div class="hero">' +
        '<div class="hero-date">Сегодня, ' + dateText + '</div>' +
        '<div class="hero-icon">' + weatherSvg(current.weather_code) + '</div>' +
        '<div class="hero-temp">' + fmtTemp(current.temperature_2m) + '</div>' +
        '<div class="hero-condition">' + weatherText(current.weather_code) + '</div>' +
        '<div class="hero-range">Ощущается как ' + fmtTemp(current.apparent_temperature) + ' · ветер ' + Math.round(current.wind_speed_10m) + ' м/с</div>' +
        '<div class="hero-details">' +
        '<div><div class="hero-detail-value">' + Math.round(current.relative_humidity_2m) + '%</div><div class="hero-detail-label">Влажность</div></div>' +
        '<div><div class="hero-detail-value">' + visKm + '</div><div class="hero-detail-label">Видимость</div></div>' +
        '<div><div class="hero-detail-value">' + fmtTemp(daily.temperature_2m_max[0]) + '</div><div class="hero-detail-label">Максимум</div></div>' +
        '</div></div>' +
        '<div class="section-title">Почасовой прогноз</div>' +
        '<div class="hourly-wrap">' +
        '<button type="button" class="hourly-btn left" id="hourlyBtnLeft" onclick="scrollHourly(-1)" aria-label="Назад">' +
        '<svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>' +
        '<div class="hourly" id="hourlyScroll">' + hourlyHtml + '</div>' +
        '<button type="button" class="hourly-btn right" id="hourlyBtnRight" onclick="scrollHourly(1)" aria-label="Вперёд">' +
        '<svg viewBox="0 0 24 24"><path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/></svg></button>' +
        '</div>' +
        '<div class="section-title">На 7 дней</div>' +
        '<div class="daily-list">' + dailyPreview + '</div>' +
        '<div class="status">' + getStatusDot() + state.apiSource + ' · Обновлено: ' + (state.lastUpdate || '—') + '</div>';
}

function renderForecast() {
    if (state.loading && !state.weather) {
        return '<div class="center-msg"><div class="spinner"></div><div>Загрузка...</div></div>';
    }
    if (!state.weather) return '<div class="center-msg">Нет данных</div>';

    const { daily } = state.weather;
    const maxPrecip = Math.max(...(daily.precipitation_probability_max || [0]));
    const maxWind = Math.round(Math.max(...(daily.wind_speed_10m_max || [0])));
    const minTemp = Math.min(...(daily.temperature_2m_min || [0]));

    let listHtml = '';
    daily.time.forEach((d, i) => {
        const isExp = state.expandedDay === i;
        listHtml +=
            '<div class="daily-item clickable' + (isExp ? ' expanded' : '') + '" onclick="toggleDayDetail(' + i + ')">' +
            '<div class="day-name">' + dayLabel(d, i) + '</div>' +
            '<div class="day-icon">' + weatherSvg(daily.weather_code[i]) + '</div>' +
            '<div class="day-desc">' + weatherText(daily.weather_code[i]) + '</div>' +
            '<div class="day-temps"><span>' + fmtTemp(daily.temperature_2m_max[i]) + '</span><span class="temp-low">' + fmtTemp(daily.temperature_2m_min[i]) + '</span></div>' +
            '<svg class="day-chevron" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>' +
            '</div>' +
            '<div class="day-details' + (isExp ? ' open' : '') + '">' +
            '<div class="day-details-grid">' +
            '<div><div class="day-detail-label">Макс.</div><div class="day-detail-value">' + fmtTemp(daily.temperature_2m_max[i]) + '</div></div>' +
            '<div><div class="day-detail-label">Мин.</div><div class="day-detail-value">' + fmtTemp(daily.temperature_2m_min[i]) + '</div></div>' +
            '<div><div class="day-detail-label">Осадки</div><div class="day-detail-value">' + Math.round(daily.precipitation_probability_max[i] || 0) + '%</div></div>' +
            '<div><div class="day-detail-label">Ветер</div><div class="day-detail-value">' + Math.round(daily.wind_speed_10m_max[i] || 0) + ' м/с</div></div>' +
            '<div><div class="day-detail-label">Состояние</div><div class="day-detail-value">' + weatherText(daily.weather_code[i]) + '</div></div>' +
            '</div></div>';
    });

    return '<div class="forecast-layout">' +
        '<div class="forecast-left">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">' +
        '<div style="font-size:18px;font-weight:700;color:#F0EAF8">На 7 дней</div>' +
        '<div style="font-size:12px;color:#8B7FA8">' +
        (daily.time[0] ? new Date(daily.time[0] + 'T12:00:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : '') +
        '</div></div>' +
        '<div class="daily-list">' + listHtml + '</div>' +
        '</div>' +
        '<div>' +
        '<div class="section-title" style="margin-top:0">Условия на неделе</div>' +
        '<div class="conditions-card">' +
        '<div class="cond-row"><span class="cond-label">Вероятность осадков</span><span class="cond-value">до ' + Math.round(maxPrecip) + '%</span></div>' +
        '<div class="cond-row"><span class="cond-label">Максимальный ветер</span><span class="cond-value">' + maxWind + ' м/с</span></div>' +
        '<div class="cond-row"><span class="cond-label">Мин. температура</span><span class="cond-value">' + fmtTemp(minTemp) + '</span></div>' +
        '</div>' +
        '<div class="status" style="margin-top:18px">' + getStatusDot() + state.apiSource + ' · Обновлено: ' + (state.lastUpdate || '—') + '</div>' +
        '</div></div>';
}

function toggleDayDetail(i) {
    state.expandedDay = state.expandedDay === i ? null : i;
    render();
}
window.toggleDayDetail = toggleDayDetail;

/* Map */
let rainMapInstance = null;
let currentWeatherLayer = null;
let activeLayerType = 'precipitation';

const LAYER_ICONS = {
    temperature: '<svg viewBox="0 0 24 24"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>',
    precipitation: '<svg viewBox="0 0 24 24"><path d="M6 14.5a4.5 4.5 0 0 1 8.5-2A3 3 0 0 1 15.5 18H7a3 3 0 0 1-1-5.85"/><path d="M9 19v2M12 18.5v2.5M15 19v2"/></svg>',
    wind: '<svg viewBox="0 0 24 24"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>',
    pressure: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 4 5-7"/></svg>'
};

function renderRainMap() {
    if (!state.weather) return '<div class="center-msg"><div class="spinner"></div></div>';
    const d = state.weather.daily;
    const p = d.precipitation_probability_max || [];
    const max = Math.max(...p, 1);

    let html = '<div class="rain-map-title">Карта погоды</div>' +
        '<div class="rain-map-city">' + escapeHtml(state.city.name) + '</div>' +
        '<div class="layer-buttons">';
    [
        { id: 'temperature', label: 'Температура' },
        { id: 'precipitation', label: 'Осадки' },
        { id: 'wind', label: 'Ветер' },
        { id: 'pressure', label: 'Давление' }
    ].forEach(btn => {
        html += '<button class="layer-btn' + (btn.id === activeLayerType ? ' active' : '') +
            '" data-type="' + btn.id + '" onclick="switchWeatherLayer(\'' + btn.id + '\')">' +
            LAYER_ICONS[btn.id] + '<span>' + btn.label + '</span></button>';
    });
    html += '</div><div id="rainMap" class="rain-map"></div>';
    html += '<div class="section-title">Вероятность осадков</div><div class="daily-list">';
    p.slice(0, 7).forEach((v, i) => {
        const w = Math.round((v / max) * 100);
        html += '<div class="daily-item">' +
            '<div class="day-name">' + dayLabel(d.time[i], i) + '</div>' +
            '<div class="rain-bar-container"><div class="rain-bar" style="width:' + w + '%"></div></div>' +
            '<div class="rain-value">' + Math.round(v) + '%</div></div>';
    });
    html += '</div><div class="status">' + getStatusDot() + state.apiSource + ' · Обновлено: ' + (state.lastUpdate || '—') + '</div>';
    setTimeout(initRainMap, 50);
    return html;
}

function switchWeatherLayer(type) {
    activeLayerType = type;
    document.querySelectorAll('.layer-btn').forEach(b => b.classList.toggle('active', b.dataset.type === type));
    if (rainMapInstance) loadWeatherLayer(type).catch(e => console.warn(e));
}
window.switchWeatherLayer = switchWeatherLayer;

function loadLeaflet(cb) {
    if (typeof L !== 'undefined') { cb(); return; }
    if (window._leafletLoading) { window._leafletLoading.push(cb); return; }
    window._leafletLoading = [cb];
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
    s.onload = () => { const cbs = window._leafletLoading || []; window._leafletLoading = null; cbs.forEach(c => c()); };
    s.onerror = () => {
        window._leafletLoading = null;
        const el = document.getElementById('rainMap');
        if (el) el.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#8B7FA8;font-size:13px">Не удалось загрузить карту</div>';
    };
    document.head.appendChild(s);
}

function initRainMap() {
    const el = document.getElementById('rainMap');
    if (!el) return;

    if (typeof L === 'undefined') {
        el.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#8B7FA8;font-size:13px">Загрузка карты...</div>';
        loadLeaflet(() => initRainMap());
        return;
    }

    if (rainMapInstance) {
        try { rainMapInstance.remove(); } catch (e) {}
        rainMapInstance = null;
        currentWeatherLayer = null;
    }

    const lat = Number(state.city.lat);
    const lon = Number(state.city.lon);
    const safeLat = Number.isFinite(lat) ? lat : 59.93;
    const safeLon = Number.isFinite(lon) ? lon : 30.33;

    rainMapInstance = L.map('rainMap', {
        zoomControl: true,
        attributionControl: false,
        maxZoom: 12
    }).setView([safeLat, safeLon], 7);

    L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        {
            maxZoom: 16,
            attribution: '© Esri'
        }
    ).addTo(rainMapInstance);

    L.marker([safeLat, safeLon])
        .addTo(rainMapInstance)
        .bindPopup(state.city.name || '')
        .openPopup();

    loadWeatherLayer(activeLayerType);

    setTimeout(() => {
        if (rainMapInstance) {
            rainMapInstance.invalidateSize();
            rainMapInstance.setView([safeLat, safeLon], 7);
        }
    }, 200);
}

async function loadWeatherLayer(type) {
    if (!rainMapInstance) return;

    if (currentWeatherLayer) {
        try { rainMapInstance.removeLayer(currentWeatherLayer); } catch (e) {}
        currentWeatherLayer = null;
    }
    const old = document.getElementById('mapLegend');
    if (old) old.remove();

    const API_KEY = 'c1b63715d2e89b52206b332f25ffa38e';

    function addLegend(title, cls, labels) {
        const div = document.createElement('div');
        div.id = 'mapLegend';
        div.className = 'map-legend ' + cls;
        let h = '<div class="map-legend-title">' + title + '</div>';
        labels.forEach((lab, i) => {
            h += '<div class="map-legend-row"><div class="map-legend-color color-' + (i + 1) + '"></div><span>' + lab + '</span></div>';
        });
        div.innerHTML = h;
        const mapEl = document.getElementById('rainMap');
        if (mapEl) mapEl.appendChild(div);
    }

    if (type === 'precipitation') {
        try {
            const r = await fetch('https://api.rainviewer.com/public/weather-maps.json');
            const data = await r.json();
            const frames = (data.radar && data.radar.past) ? data.radar.past : [];
            const last = frames.length ? frames[frames.length - 1] : null;
            if (last && last.path) {
                const host = data.host || 'https://tilecache.rainviewer.com';
                const url = host + last.path + '/256/{z}/{x}/{y}/2/1_1.png';
                currentWeatherLayer = L.tileLayer(url, {
                    opacity: 0.75,
                    maxZoom: 12,
                    zIndex: 10
                });
                currentWeatherLayer.addTo(rainMapInstance);
                addLegend('Осадки (радар)', 'legend-precip', ['слабо', '', 'умеренно', '', 'сильно', '']);
                return;
            }
        } catch (e) {
            console.warn('RainViewer fail', e);
        }

        currentWeatherLayer = L.tileLayer(
            'https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=' + API_KEY,
            { opacity: 0.75, maxZoom: 12, zIndex: 10 }
        );
        currentWeatherLayer.addTo(rainMapInstance);
        addLegend('Осадки (мм)', 'legend-precip', ['0', '1', '5', '10', '20', '50+']);
        return;
    }

    const urls = {
        temperature: 'https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=' + API_KEY,
        wind:        'https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=' + API_KEY,
        pressure:    'https://tile.openweathermap.org/map/pressure_new/{z}/{x}/{y}.png?appid=' + API_KEY
    };
    const legends = {
        temperature: { title: 'Температура (°C)', cls: 'legend-temp', labels: ['-30°', '-15°', '0°', '15°', '30°', '45°'] },
        wind:        { title: 'Ветер (м/с)', cls: 'legend-wind', labels: ['0', '5', '10', '15', '20', '30+'] },
        pressure:    { title: 'Давление (гПа)', cls: 'legend-pressure', labels: ['960', '980', '1000', '1013', '1030', '1050+'] }
    };

    currentWeatherLayer = L.tileLayer(urls[type] || urls.temperature, {
        opacity: 0.72, maxZoom: 12, zIndex: 10
    });
    currentWeatherLayer.addTo(rainMapInstance);

    const ld = legends[type] || legends.temperature;
    addLegend(ld.title, ld.cls, ld.labels);
}

function getStatusDot() {
    return state.isDemo ? '<span class="demo-dot"></span>' : '<span class="live-dot"></span>';
}

function weatherText(code) {
    const map = {
        0: 'Ясно', 1: 'Преимущественно ясно', 2: 'Переменная облачность', 3: 'Пасмурно',
        45: 'Туман', 48: 'Иней',
        51: 'Лёгкая морось', 53: 'Морось', 55: 'Сильная морось',
        56: 'Ледяная морось', 57: 'Сильная ледяная морось',
        61: 'Слабый дождь', 63: 'Дождь', 65: 'Сильный дождь',
        66: 'Ледяной дождь', 67: 'Сильный ледяной дождь',
        71: 'Слабый снег', 73: 'Снег', 75: 'Сильный снег', 77: 'Снежные зёрна',
        80: 'Лёгкий ливень', 81: 'Ливень', 82: 'Сильный ливень',
        85: 'Снегопад', 86: 'Сильный снегопад',
        95: 'Гроза', 96: 'Гроза с градом', 99: 'Сильная гроза с градом'
    };
    return map[code] || 'Неизвестно';
}

function fmtTemp(v) {
    if (v == null || isNaN(v)) return '—';
    const r = Math.round(v);
    return (r < 0 ? '−' + Math.abs(r) : r > 0 ? '+' + r : '0') + '°';
}

function dayLabel(dateStr, i) {
    if (i === 0) return 'Сегодня';
    if (i === 1) return 'Завтра';
    return new Date(dateStr + 'T12:00:00')
        .toLocaleDateString('ru-RU', { weekday: 'long' })
        .replace(/^./, c => c.toUpperCase());
}

function escapeHtml(s) {
    if (!s) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}


function scrollHourly(dir) {
    const sc = document.getElementById('hourlyScroll');
    if (!sc) return;
    const dx = (dir > 0 ? 1 : -1) * Math.min(240, Math.max(160, sc.clientWidth * 0.7));
    const start = sc.scrollLeft;
    const maxScroll = Math.max(0, sc.scrollWidth - sc.clientWidth);
    const target = Math.max(0, Math.min(maxScroll, start + dx));
    const dist = target - start;
    if (Math.abs(dist) < 1) return;
    const duration = 360;
    const t0 = performance.now();
    function step(now) {
        const p = Math.min(1, (now - t0) / duration);
        const e = 1 - Math.pow(1 - p, 3);
        sc.scrollLeft = start + dist * e;
        if (p < 1) requestAnimationFrame(step);
        else updateHourlyBtns();
    }
    requestAnimationFrame(step);
}
window.scrollHourly = scrollHourly;

function updateHourlyBtns() {
    const sc = document.getElementById('hourlyScroll');
    const left = document.getElementById('hourlyBtnLeft');
    const right = document.getElementById('hourlyBtnRight');
    if (!sc) return;
    const max = Math.max(0, sc.scrollWidth - sc.clientWidth);
    if (left) left.classList.toggle('hidden', sc.scrollLeft <= 8);
    if (right) right.classList.toggle('hidden', max <= 8 || sc.scrollLeft >= max - 8);
}

function bindHourlyScroll() {
    const sc = document.getElementById('hourlyScroll');
    if (!sc) return;
    sc.onscroll = updateHourlyBtns;
    requestAnimationFrame(updateHourlyBtns);
}

function switchTab(tab) {
    try {
        if (state.tab === 'rain' && tab !== 'rain' && rainMapInstance) {
            try { rainMapInstance.remove(); } catch (e) {}
            rainMapInstance = null;
            currentWeatherLayer = null;
        }
        state.tab = tab || 'today';
        state.expandedDay = null;
        state.searchOpen = false;
        document.querySelectorAll('.tab-item').forEach(el => {
            el.classList.toggle('active', el.dataset.tab === state.tab);
        });
        render();
    } catch (err) {
        console.error('[TAB]', err);
    }
}

let searchTimer = null;

function toggleSearch(e) {
    if (e) e.stopPropagation();
    state.searchOpen = !state.searchOpen;
    const panel = document.getElementById('searchPanel');
    const loc = document.getElementById('locationBar');
    if (panel) panel.classList.toggle('open', state.searchOpen);
    if (loc) loc.classList.toggle('open', state.searchOpen);
    if (state.searchOpen) {
        const inp = document.getElementById('searchInput');
        if (inp) {
            inp.value = '';
            const res = document.getElementById('searchResults');
            if (res) res.innerHTML = '';
            setTimeout(() => { inp.focus(); bindSearchInput(); }, 50);
        }
    }
}

function bindSearchInput() {
    const inp = document.getElementById('searchInput');
    if (!inp || inp._bound) return;
    inp._bound = true;
    inp.addEventListener('input', (e) => {
        clearTimeout(searchTimer);
        const q = e.target.value.trim();
        const res = document.getElementById('searchResults');
        if (!res) return;
        if (q.length < 2) { res.innerHTML = ''; return; }
        searchTimer = setTimeout(async () => {
            try {
                const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=ru&format=json`);
                const data = await r.json();
                const results = data.results || [];
                if (!results.length) {
                    res.innerHTML = '<div style="padding:12px;text-align:center;color:#8B7FA8;font-size:13px">Города не найдены</div>';
                    return;
                }
                res.innerHTML = results.map(c =>
                    '<div class="city-result" onclick="selectCity(\'' +
                    c.name.replace(/'/g, "\\'") + '\', ' + c.latitude + ', ' + c.longitude + ', \'' +
                    (c.country || '').replace(/'/g, "\\'") + '\')">' +
                    '<div><div class="city-result-name">' + escapeHtml(c.name) + '</div>' +
                    '<div class="city-result-sub">' + [c.admin1, c.country].filter(Boolean).map(escapeHtml).join(' · ') + '</div></div>' +
                    '<svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></div>'
                ).join('');
            } catch (err) {
                res.innerHTML = '<div style="padding:12px;text-align:center;color:#8B7FA8">Ошибка поиска</div>';
            }
        }, 280);
    });
}

function selectCity(name, lat, lon, country) {
    state.city = { name, lat, lon, country };
    state.searchOpen = false;
    try { localStorage.setItem('weather_city', JSON.stringify(state.city)); } catch (e) {}
    loadWeather();
}

document.addEventListener('click', (e) => {
    if (!state.searchOpen) return;
    const wrap = document.querySelector('.location-wrap');
    if (wrap && !wrap.contains(e.target)) {
        state.searchOpen = false;
        const panel = document.getElementById('searchPanel');
        const loc = document.getElementById('locationBar');
        if (panel) panel.classList.remove('open');
        if (loc) loc.classList.remove('open');
    }
});

window.switchTab = switchTab;
window.toggleSearch = toggleSearch;
window.selectCity = selectCity;
window.loadWeather = loadWeather;

let updateInterval;
function startAutoUpdate() {
    clearInterval(updateInterval);
    updateInterval = setInterval(() => {
        if (document.hidden) return;
        if (!state.loading && state.tab === 'today') loadWeather();
    }, 5 * 60 * 1000);
}
document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(updateInterval);
    else { startAutoUpdate(); if (!state.loading) loadWeather(); }
});
startAutoUpdate();
initApp();

async function initApp() {
    const cached = getCachedWeather();
    if (cached) {
        state.weather = cached;
        state.loading = false;
        state.apiSource = 'кэш';
        state.lastUpdate = 'кэш';
    }
    const saved = localStorage.getItem('weather_city');
    if (saved) {
        try { state.city = JSON.parse(saved); } catch (e) {}
    }
    render();
    if (!saved) {
        const geo = await getCityByIP();
        if (geo) {
            state.city = geo;
            try { localStorage.setItem('weather_city', JSON.stringify(state.city)); } catch (e) {}
            render();
        }
    }
    state.loading = false;
    await loadWeather();
}
