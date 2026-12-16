import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
    })

    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('\n========== MONGODB DIAGNOSTICS ==========')

    console.error('Error name:', error.name)
    console.error('Error message:', error.message)

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.error(`\nServer: ${address}`)

        if (server.error) {
          console.error('Server error:', server.error.message)
          console.error('Server error stack:', server.error.stack)

          if (server.error.cause) {
            console.error('Underlying cause:', server.error.cause)
          }
        }
      }
    }

    console.error('\n=========================================\n')

    process.exit(1)
  }
}

export default connectDB