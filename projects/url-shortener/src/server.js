import express from 'express'
import dotenv from 'dotenv'
import { randomBytes } from 'node:crypto'
import cors from "cors";
import connectDB from './config/db.js'
import Url from './models/url.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// ========================================
// MIDDLEWARE
// ========================================

app.use(express.json())
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://silly-gingersnap-26b8fe.netlify.app",
    ],
  })
);
// ========================================
// HELPER FUNCTIONS
// ========================================

// Generate a random short code
function generateShortCode() {
  return randomBytes(4).toString('hex')
}

// Validate submitted URLs
function isValidUrl(value) {
  try {
    const parsedUrl = new URL(value)

    return (
      parsedUrl.protocol === 'http:' ||
      parsedUrl.protocol === 'https:'
    )
  } catch {
    return false
  }
}

// ========================================
// BASIC ROUTES
// ========================================

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to Natinael URL Shortener API!')
})

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'URL Shortener API is running successfully.',
  })
})

// ========================================
// URL SHORTENING
// ========================================

app.post('/api/shorten', async (req, res) => {
  try {
    const { originalUrl } = req.body

    // Check whether URL was provided
    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a URL.',
      })
    }

    // Validate URL
    if (
      typeof originalUrl !== 'string' ||
      !isValidUrl(originalUrl)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid HTTP or HTTPS URL.',
      })
    }

    // Generate a unique short code
    let savedUrl
    let attempts = 0

    while (!savedUrl && attempts < 5) {
      const shortCode = generateShortCode()

      try {
        savedUrl = await Url.create({
          originalUrl,
          shortCode,
        })
      } catch (error) {
        if (error.code === 11000) {
          attempts++
        } else {
          throw error
        }
      }
    }

    // Handle unsuccessful code generation
    if (!savedUrl) {
      return res.status(500).json({
        success: false,
        message: 'Could not generate a unique short code.',
      })
    }

    // Construct shortened URL
    const shortUrl =
      `${req.protocol}://${req.get('host')}/${savedUrl.shortCode}`

    return res.status(201).json({
      success: true,
      message: 'Short URL created successfully.',
      data: {
        originalUrl: savedUrl.originalUrl,
        shortCode: savedUrl.shortCode,
        shortUrl,
        createdAt: savedUrl.createdAt,
      },
    })
  } catch (error) {
    console.error('URL creation error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Server error while creating short URL.',
    })
  }
})

// ========================================
// RETRIEVE ALL URLS
// ========================================

app.get('/api/urls', async (req, res) => {
  try {
    const allUrls = await Url.find().sort({
      createdAt: -1,
    })

    return res.status(200).json({
      success: true,
      count: allUrls.length,
      data: allUrls,
    })
  } catch (error) {
    console.error('URL retrieval error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Could not retrieve URLs.',
    })
  }
})

// ========================================
// ANALYTICS SUMMARY
// ========================================

app.get('/api/analytics/summary', async (req, res) => {
  try {
    const result = await Url.aggregate([
      {
        $group: {
          _id: null,

          totalUrls: {
            $sum: 1,
          },

          totalClicks: {
            $sum: {
              $ifNull: ['$clicks', 0],
            },
          },
        },
      },
    ])

    const summary = result[0] || {
      totalUrls: 0,
      totalClicks: 0,
    }

    // Calculate average using every URL.
    const averageClicks =
      summary.totalUrls > 0
        ? summary.totalClicks / summary.totalUrls
        : 0

    return res.status(200).json({
      success: true,
      data: {
        totalUrls: summary.totalUrls,
        totalClicks: summary.totalClicks,
        averageClicks: Number(averageClicks.toFixed(2)),
      },
    })
  } catch (error) {
    console.error('Analytics summary error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve analytics summary.',
    })
  }
})

// ========================================
// POPULAR URLS
// ========================================

app.get('/api/analytics/popular', async (req, res) => {
  try {
    const popularUrls = await Url.find()
      .sort({ clicks: -1 })
      .limit(5)

    return res.status(200).json({
      success: true,
      count: popularUrls.length,
      data: popularUrls,
    })
  } catch (error) {
    console.error('Popular URLs error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve popular URLs.',
    })
  }
})

// ========================================
// SHORT URL REDIRECTION
// ========================================

app.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params

    // Find URL and increment click count
    const urlData = await Url.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    )

    if (!urlData) {
      return res.status(404).json({
        success: false,
        message: 'Short URL not found.',
      })
    }

    // Redirect to original URL
    return res.redirect(302, urlData.originalUrl)

  } catch (error) {
    console.error('Redirect error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Server error while redirecting.',
    })
  }
})

// ========================================
// START SERVER
// ========================================

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(
        `Server running at http://localhost:${PORT}`
      )
    })
  } catch (error) {
    console.error(
      'Application startup failed:',
      error.message
    )

    process.exit(1)
  }
}

startServer()