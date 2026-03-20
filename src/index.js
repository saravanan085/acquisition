const PORT = process.env.PORT || 3000
import app from '#src/app.js'

app.listen(PORT, () => {
  console.log('Server is running on port 3000')
})
