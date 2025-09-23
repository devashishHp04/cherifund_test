import React from 'react'
import PageBanner from '../common/PageBanner'
import { bannerBg } from '@/public/assets'
import EventPage from './Events'

const Event = () => {
  return (
    <div>
      <PageBanner bgImage={bannerBg} title="Our Events" />
      <EventPage />
    </div>
  )
}

export default Event
