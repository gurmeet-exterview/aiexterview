import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const NotVerified = () => {
  return (
    <div className="text-center max-w-md mx-auto">
            <div className="mb-6 flex items-center justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/exterview-logo-dark-dtok7C7XSgr5jbvG00SWWOgNqecayZ.png"
                alt="Exterview"
                width={160}
                height={40}
                priority
              />
            </div>

            <h2 className="text-2xl font-semi mb-2">Waiting for verification</h2>
            <p className="text-[#737373] mb-8">
              Once Verified you will be able to explore our Exterview features for rockstar
            </p>

            <Link
              href="https://www.exterview.ai/"
              className="block w-full bg-[#1561ff] text-white py-3 px-4 rounded-md text-center font-medium hover:bg-blue-600 transition-colors"
            >
              Go to help center
            </Link>
          </div>
  )
}

export default NotVerified