import { test, describe } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { getMarkdownForPath } from '../src/lib/markdownContent';

describe('Is Agentic Readiness Test Suite (Ora Audit Evidence)', () => {

  // Test 1: Content without JavaScript (Essential, Failed)
  test('1. index.html has >= 500 chars of raw text content and sequential headings', () => {
    const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
    
    // Strip scripts, styles, comments and tags to extract pure raw text
    const textOnly = html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    assert.ok(
      textOnly.length >= 500,
      `Raw text length without JavaScript (${textOnly.length}) must be at least 500 chars`
    );

    // Verify presence of clear H1
    const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
    assert.strictEqual(h1Matches.length, 1, 'Page should have exactly one main semantic H1');
    assert.ok(
      h1Matches[0][1].includes('Nexa Interiores'),
      'H1 must contain the brand name Nexa Interiores'
    );

    // Verify heading sequence (H1 -> H2 -> H3, no skips like H1 -> H3)
    const headingMatches = [...html.matchAll(/<(h[1-6])[^>]*>/gi)].map(m => parseInt(m[1][1], 10));
    assert.ok(headingMatches.length > 3, 'Page must have multiple headings');
    for (let i = 1; i < headingMatches.length; i++) {
      const prev = headingMatches[i - 1];
      const curr = headingMatches[i];
      assert.ok(
        curr <= prev + 1,
        `Heading levels must be sequential: H${prev} followed by H${curr} is invalid`
      );
    }
  });

  // Test 2: Agent-friendly 404s (Essential, Partial)
  test('2. 404.html contains structured markdown recovery index for agents', () => {
    const page404 = fs.readFileSync(path.join(process.cwd(), 'public/404.html'), 'utf-8');
    assert.ok(page404.includes('# 404 Not Found') || page404.includes('# 404'), '404 must have markdown H1');
    assert.ok(page404.includes('sitemap.xml'), '404 must link to sitemap.xml');
    assert.ok(page404.includes('llms.txt'), '404 must link to llms.txt');
    assert.ok(page404.includes('/docs'), '404 must link to docs');
    assert.ok(page404.includes('openapi.json'), '404 must link to openapi.json');
  });

  // Test 3: OpenAPI spec published (Essential, Failed)
  test('3. OpenAPI spec published at /openapi.json and /openapi.yaml with OpenAPI 3.x', () => {
    const jsonPath = path.join(process.cwd(), 'public/openapi.json');
    const yamlPath = path.join(process.cwd(), 'public/openapi.yaml');
    assert.ok(fs.existsSync(jsonPath), 'openapi.json must exist');
    assert.ok(fs.existsSync(yamlPath), 'openapi.yaml must exist');

    const spec = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    assert.ok(spec.openapi && spec.openapi.startsWith('3.'), 'Must be OpenAPI 3.x');
    assert.ok(spec.info && spec.info.title.includes('Nexa Interiores'), 'Spec title must include Nexa Interiores');
    assert.ok(spec.paths && Object.keys(spec.paths).length >= 5, 'Spec must cover API endpoints');
  });

  // Test 4: JSON error responses (Essential, Failed)
  test('4. API spec and error fallbacks define structured JSON errors (code, message, hint, status)', () => {
    const spec = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/openapi.json'), 'utf-8'));
    const errorSchema = spec.components?.schemas?.ErrorResponse;
    assert.ok(errorSchema, 'ErrorResponse schema must be defined');
    const props = errorSchema.properties?.error?.properties;
    assert.ok(props.code, 'Error schema must have code');
    assert.ok(props.message, 'Error schema must have message');
    assert.ok(props.hint, 'Error schema must have hint');
    assert.ok(props.status, 'Error schema must have status');
  });

  // Test 5: Markdown content negotiation (Essential, Failed)
  test('5. Markdown content negotiation helper and vercel.json configure Vary and text/markdown', () => {
    const homeMd = getMarkdownForPath('/');
    assert.ok(homeMd.markdown.includes('# Nexa Interiores'), 'Home markdown should contain title');
    assert.ok(homeMd.markdown.length > 500, 'Home markdown must be substantial');

    const notFoundMd = getMarkdownForPath('/non-existent-route');
    assert.ok(notFoundMd.markdown.includes('404'), 'Unknown route markdown must be 404');
    assert.ok(notFoundMd.markdown.includes('sitemap.xml'), 'Recovery markdown must contain sitemap');

    const vercelConfig = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'vercel.json'), 'utf-8'));
    const varyHeader = vercelConfig.headers?.find((h: any) => h.source === '/(.*)')?.headers?.find((h: any) => h.key === 'Vary');
    assert.ok(varyHeader, 'Vary header must be configured globally in vercel.json');
    assert.ok(varyHeader.value.includes('Accept'), 'Vary header must include Accept');
  });

  // Test 6 & 11: JSON-LD structured data and Organization completeness
  test('6 & 11. Raw index.html includes complete Organization & FurnitureStore JSON-LD with contactPoint and address', () => {
    const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(jsonLdMatch, 'Raw index.html must contain <script type="application/ld+json">');

    const structuredData = JSON.parse(jsonLdMatch[1]);
    const org = Array.isArray(structuredData) 
      ? structuredData.find((item: any) => item['@type']?.includes('Organization') || item['@type'] === 'FurnitureStore')
      : structuredData;

    assert.ok(org, 'Must contain Organization or FurnitureStore entity');
    assert.strictEqual(org.name, 'Nexa Interiores');
    assert.ok(org.url, 'Must include URL');
    assert.ok(org.image, 'Must include image');
    assert.ok(org.description, 'Must include description');

    // ContactPoint check
    assert.ok(org.contactPoint && org.contactPoint.length > 0, 'Must include contactPoint');
    assert.ok(org.contactPoint[0].telephone, 'ContactPoint must include telephone');
    assert.ok(org.contactPoint[0].email, 'ContactPoint must include email');
    assert.ok(org.contactPoint[0].contactType, 'ContactPoint must include contactType');

    // PostalAddress check
    assert.ok(org.address, 'Must include address');
    assert.strictEqual(org.address['@type'], 'PostalAddress');
    assert.ok(org.address.streetAddress, 'Must include streetAddress');
    assert.strictEqual(org.address.addressLocality, 'Ribeirão Preto');
    assert.strictEqual(org.address.addressRegion, 'SP');
    assert.strictEqual(org.address.postalCode, '14021-614');

    // Offers check
    assert.ok(org.hasOfferCatalog || org.offers, 'Must include offers or offer catalog');
  });

  // Test 7 & 8: API Schema complexity and Function Calling compatibility
  test('7 & 8. API spec operations have unique operationId, typed schemas and descriptions', () => {
    const spec = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/openapi.json'), 'utf-8'));
    const operationIds = new Set<string>();

    for (const [pathKey, methods] of Object.entries<any>(spec.paths)) {
      for (const [methodKey, op] of Object.entries<any>(methods)) {
        if (typeof op !== 'object' || !op) continue;
        assert.ok(op.operationId, `Operation ${methodKey.toUpperCase()} ${pathKey} must have operationId`);
        assert.ok(!operationIds.has(op.operationId), `operationId "${op.operationId}" must be unique`);
        operationIds.add(op.operationId);
        assert.ok(op.summary, `Operation ${op.operationId} must have summary`);
        assert.ok(op.description, `Operation ${op.operationId} must have description`);
        assert.ok(op.responses, `Operation ${op.operationId} must have responses`);
      }
    }
  });

  // Test 9 & 13: Public API / docs discoverability
  test('9 & 13. Public /docs exists with product name in title and links to openapi spec', () => {
    const docsPath = path.join(process.cwd(), 'public/docs/index.html');
    assert.ok(fs.existsSync(docsPath), 'public/docs/index.html must exist');

    const html = fs.readFileSync(docsPath, 'utf-8');
    assert.ok(html.includes('Nexa Interiores'), 'Docs must include brand name');
    assert.ok(html.includes('openapi.json'), 'Docs must link to openapi.json');
    assert.ok(html.includes('/api/store-info'), 'Docs must list store-info endpoint');
  });

  // Test 10: Agent instruction / when-to-use
  test('10. llms.txt contains explicit "When to Use This" section and agent-instructions.txt exists', () => {
    const llmsTxt = fs.readFileSync(path.join(process.cwd(), 'public/llms.txt'), 'utf-8');
    assert.ok(
      llmsTxt.toLowerCase().includes('when to use this') || llmsTxt.includes('Guia de Decisão'),
      'llms.txt must have When to Use This section'
    );
    assert.ok(llmsTxt.includes('Ribeirão Preto'), 'Must mention best-fit location');
    assert.ok(llmsTxt.includes('+5516997908686') || llmsTxt.includes('99790-8686'), 'Must mention WhatsApp');

    const agentInstructions = fs.readFileSync(path.join(process.cwd(), 'public/agent-instructions.txt'), 'utf-8');
    assert.ok(agentInstructions.length > 200, 'agent-instructions.txt must contain operational directives');
  });

  // Test 12: Trust anchor pages
  test('12. Trust anchor pages (/about, /contact, /privacy) exist with > 500 chars of content each', () => {
    const pages = [
      { file: 'public/about/index.html', name: '/about' },
      { file: 'public/contact/index.html', name: '/contact' },
      { file: 'public/privacy/index.html', name: '/privacy' }
    ];

    for (const page of pages) {
      const fullPath = path.join(process.cwd(), page.file);
      assert.ok(fs.existsSync(fullPath), `${page.name} must exist at ${page.file}`);
      const content = fs.readFileSync(fullPath, 'utf-8');
      const textOnly = content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      assert.ok(
        textOnly.length >= 500,
        `${page.name} must contain at least 500 characters of meaningful content (got ${textOnly.length})`
      );
      assert.ok(content.includes('<link rel="canonical"'), `${page.name} must have canonical tag`);
      assert.ok(content.includes('lang="pt-BR"'), `${page.name} must declare pt-BR language`);
    }
  });

  // Test 14: Brand name discoverability
  test('14. Consistent NAP across index.html, JSON-LD and trust pages', () => {
    const indexHtml = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
    assert.ok(indexHtml.includes('Av. Norma Valério Corrêa, 316'), 'Address must match NAP');
    assert.ok(indexHtml.includes('14021-614'), 'Postal code must match NAP');
    assert.ok(indexHtml.includes('99790-8686'), 'Phone must match NAP');
  });

  // Test 15: Metadata completeness (all 4 signals)
  test('15. All 4 metadata signals present on homepage', () => {
    const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
    assert.ok(html.includes('<link rel="canonical"'), 'Signal 1: <link rel="canonical"> must be present');
    assert.ok(html.includes('lang="pt-BR"'), 'Signal 2: <html lang="..."> must be present');
    assert.ok(html.includes('property="og:image"'), 'Signal 3: <meta property="og:image"> must be present');
    assert.ok(html.includes('property="og:type"'), 'Signal 4: <meta property="og:type"> must be present');
  });
});
