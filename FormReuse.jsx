function FormReuse({ title, children, onSubmit }) {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <form
        onSubmit={onSubmit}
        className="bg-black p-6 rounded shadow w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center text-white">
          {title}
        </h2>

        {children}

        <button
          type="submit"
          className="bg-blue-500 text-white w-full p-2 rounded mt-3"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormReuse;