import type {SanityImageSource} from './sanity.image'

// ─── TypeScript Interfaces ────────────────────────────────────────────────────

export type {LayoutType} from '@/components/gallery/types'

export interface SectionImage {
  _key: string
  asset: SanityImageSource
  lqip: string | null
  dimensions: {width: number; height: number} | null
  colSpan: number | null
  featured: boolean | null
  widthCap: 'contained' | 'full' | null
  focalPoint: {x: number; y: number} | null
}

export interface ProjectSection {
  _key: string
  layoutType: string
  images: SectionImage[]
  rowHeight: number | null
  columnCount: number | null
  autoplay: boolean | null
  duration: number | null
  heroIndex: number | null
  supportCount: number | null
  thumbHeight: number | null
  // New layout fields
  thumbnailPosition: 'right' | 'bottom' | null
  thumbnailSize: number | null
  heroSide: 'left' | 'right' | null
  bentoTemplate: 'A' | 'B' | 'C' | null
  panoramaHeight: number | null
  // 2D row positioning
  sectionRow: number | null
  sectionWidth: number | null
}

export interface ProjectListItem {
  _id: string
  title: string
  slug: string
  tagline: string | null
  mediaType: 'photo' | 'video'
  coverImage: SanityImageSource
  lqip: string | null
}

export interface GalleryImage {
  _key: string
  asset: {_ref: string; _type: 'reference'}
  hotspot?: {x: number; y: number}
  crop?: {top: number; bottom: number; left: number; right: number}
  lqip: string | null
  dimensions: {width: number; height: number} | null
  displaySize: 'half' | 'third' | 'full' | null
  colSpan: number | null
}

export interface SubprojectItem {
  _id: string
  title: string
  slug: string
  tagline: string | null
  mediaType: 'photo' | 'video'
  coverImage: SanityImageSource
  lqip: string | null
}

export interface ProjectDetail {
  _id: string
  title: string
  slug: string
  mediaType: 'photo' | 'video'
  coverImage: SanityImageSource
  lqip: string | null
  muxPlaybackId: string | null
  videoPlaybackIds: string[] | null
  galleryLayout: 'mixed' | 'masonry' | '2-col' | '3-col' | 'custom' | null
  gallery: GalleryImage[] | null
  sections: ProjectSection[] | null
  subprojects: SubprojectItem[] | null
  description: unknown[] | null
  publishedAt: string | null
  role: string | null
  location: string | null
  siblings: {title: string; slug: string}[] | null
}

export interface SiteSettings {
  siteName: string | null
  tagline: string | null
  heroHeading: string | null
  heroSubheading: string | null
  featuredProjects: ProjectListItem[] | null
  bio: unknown[] | null
  profilePhoto: SanityImageSource | null
  profilePhotoLqip: string | null
  disciplines: string[] | null
  contactHeading: string | null
  contactNote: string | null
  services: {_key: string; title: string | null; description: string | null}[] | null
  contactEmail: string | null
  instagram: string | null
  vimeo: string | null
  youtube: string | null
  linkedin: string | null
  seoTitle: string | null
  seoDescription: string | null
  ogImage: SanityImageSource | null
  accentColor: string | null
  heroBgImage: SanityImageSource | null
  heroBgImageLqip: string | null
  heroLayout: 'minimal' | 'fullscreen' | 'split' | null
  showAboutPreview: boolean | null
  workGridCols: 2 | 3 | 4 | null
  cardStyle: 'below' | 'overlay' | null
  colorScheme: 'dark' | 'light' | null
  fontFamily: 'geist' | 'playfair' | 'dm-sans' | 'pf-transport' | 'pf-bague' | 'asty' | null
}

// ─── GROQ Queries ─────────────────────────────────────────────────────────────

export const siteSettingsQuery = /* groq */ `
  *[_type == "siteSettings"][0] {
    siteName,
    tagline,
    heroHeading,
    heroSubheading,
    "featuredProjects": featuredProjects[]-> {
      _id,
      title,
      "slug": slug.current,
      tagline,
      mediaType,
      coverImage,
      "lqip": coverImage.asset->metadata.lqip
    },
    bio,
    profilePhoto,
    "profilePhotoLqip": profilePhoto.asset->metadata.lqip,
    disciplines,
    contactHeading,
    contactNote,
    services,
    contactEmail,
    instagram,
    vimeo,
    youtube,
    linkedin,
    seoTitle,
    seoDescription,
    ogImage,
    accentColor,
    heroBgImage,
    "heroBgImageLqip": heroBgImage.asset->metadata.lqip,
    heroLayout,
    showAboutPreview,
    workGridCols,
    cardStyle,
    colorScheme,
    fontFamily
  }
`

export const projectsQuery = /* groq */ `
  *[_type == "project" && (mediaType != "video" || showOnWork == true) && !(_id in *[_type == "project"].subprojects[]._ref)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    tagline,
    mediaType,
    coverImage,
    "lqip": coverImage.asset->metadata.lqip
  }
`

export const projectBySlugQuery = /* groq */ `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    mediaType,
    coverImage,
    "lqip": coverImage.asset->metadata.lqip,
    "muxPlaybackId": video.asset->data.playback_ids[0].id,
    "videoPlaybackIds": videos[].asset->data.playback_ids[0].id,
    galleryLayout,
    gallery[defined(asset._ref)] {
      ...,
      "lqip": asset->metadata.lqip,
      "dimensions": asset->metadata.dimensions
    },
    "subprojects": subprojects[]->{
      _id,
      title,
      "slug": slug.current,
      tagline,
      mediaType,
      coverImage,
      "lqip": coverImage.asset->metadata.lqip
    },
    "sections": sections[] {
      _key,
      layoutType,
      rowHeight,
      columnCount,
      autoplay,
      duration,
      heroIndex,
      supportCount,
      thumbHeight,
      thumbnailPosition,
      thumbnailSize,
      heroSide,
      bentoTemplate,
      panoramaHeight,
      sectionRow,
      sectionWidth,
      images[defined(asset._ref)] {
        _key,
        asset,
        hotspot,
        crop,
        colSpan,
        featured,
        widthCap,
        focalPoint,
        "lqip": asset->metadata.lqip,
        "dimensions": asset->metadata.dimensions
      }
    },
    description,
    publishedAt,
    role,
    location,
    "siblings": *[_type == "project" && ^._id in subprojects[]._ref][0].subprojects[]->{title, "slug": slug.current}
  }
`

export const projectSlugsQuery = /* groq */ `
  *[_type == "project" && defined(slug.current)] {
    "slug": slug.current
  }
`
