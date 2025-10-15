<template>
  <div class="performance-wrapper">
    <div class="performance-card shadow-sm p-4 bg-white rounded">
      <h2 class="text-center performance-title">Performance Reviews</h2>

      <!-- Table -->
      <div class="table-responsive" v-if="editableReviews.length">
        <table class="table table-bordered table-striped styled-table">
          <thead class="table-header">
            <tr>
              <th>EMPLOYEE NAME</th>
              <th>POSITION</th>
              <th>DEPARTMENT</th>
              <th>EXCELLENT</th>
              <th>SATISFACTORY</th>
              <th>UNSATISFACTORY</th>
              <th>HR COMMENT</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="employee in editableReviews" :key="employee.employee_id">
              <td>{{ employee.name }}</td>
              <td>{{ employee.position }}</td>
              <td>{{ employee.department }}</td>
              <td><input type="checkbox" v-model="employee.excellent" /></td>
              <td><input type="checkbox" v-model="employee.satisfactory" /></td>
              <td><input type="checkbox" v-model="employee.unsatisfactory" /></td>
              <td>
                <input
                  type="text"
                  v-model="employee.hr_comment"
                  placeholder="Enter comment..."
                  class="form-control"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty or loading state -->
      <p v-if="!editableReviews.length && !loading" class="text-center mt-4 text-muted">
        No performance review data found.
      </p>
      <p v-if="loading" class="text-center mt-4 text-primary">Loading data...</p>

      <div class="text-center mt-3">
        <button class="btn btn-success" @click="saveReviews" :disabled="loading">
          <span v-if="!loading">Save Changes</span>
          <span v-else>Saving...</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'PerformanceReviews',
  data() {
    return {
      editableReviews: [],
      loading: false
    }
  },
  async mounted() {
    await this.fetchReviews()
  },
  methods: {
    async fetchReviews() {
      this.loading = true
      try {
        const res = await axios.get('http://localhost:3030/api/performance/reviews')

        // handle both array or wrapped object { data: [...] }
        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.data)
          ? res.data.data
          : []

        this.editableReviews = data.map(r => ({
          ...r,
          excellent: !!r.excellent,
          satisfactory: !!r.satisfactory,
          unsatisfactory: !!r.unsatisfactory,
          hr_comment: r.hr_comment || ''
        }))
      } catch (err) {
        console.error('Failed to load reviews:', err)
        alert('Could not load performance data. Check backend connection.')
      } finally {
        this.loading = false
      }
    },

    async saveReviews() {
      try {
        this.loading = true
        await axios.post('http://localhost:3030/api/performance/save', this.editableReviews)
        alert('Performance reviews saved successfully!')
      } catch (err) {
        console.error('Save error:', err)
        alert('Failed to save performance reviews.')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.performance-wrapper {
  padding: 2rem 1rem;
  background: #225c70;
  min-height: 100vh;
  max-width: 1250px;
  margin-left: 60px;
  color: #333;
}
.performance-card {
  background: #fbf9f5;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}
.performance-title {
  font-size: 1.8rem;
  color: #ffffff;
  background-color: #295c6d;
  padding: 16px;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}
.styled-table {
  background-color: #fbf9f5;
  border-collapse: separate;
  border-spacing: 0 0.3rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  font-size: 0.95rem;
}
.table-header th {
  background-color: #fbf9f5;
  font-weight: bold;
  text-align: center;
  white-space: nowrap;
}
.styled-table td,
.styled-table th {
  padding: 12px;
  text-align: center;
  vertical-align: middle;
  background-color: white;
}
input[type='checkbox'] {
  transform: scale(1.3);
  cursor: pointer;
}
</style>
