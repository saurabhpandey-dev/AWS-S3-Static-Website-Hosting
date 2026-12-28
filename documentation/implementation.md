# AWS S3 Implementation Documentation

## Step 1: Create an S3 Bucket

1. Open the AWS Management Console.
2. Navigate to Amazon S3.
3. Select Create Bucket.
4. Enter the bucket name: `my-testing-web255`.
5. Select the AWS region: `eu-north-1`.
6. Complete the configuration and create the bucket.

## Step 2: Enable Static Website Hosting

1. Open the created bucket.
2. Navigate to the Properties tab.
3. Find Static Website Hosting.
4. Select Edit.
5. Enable Static Website Hosting.
6. Configure the hosting type.
7. Set the index document to:

`home.html`

8. Save the changes.

## Step 3: Upload Website Files

Created a folder named `testing_website/` containing:

- `home.html`
- `script.js`
- `style.css`

Uploaded the website files to the S3 bucket.

## Step 4: Configure and Test Website Hosting

The S3 website endpoint was used to test the hosting configuration.

Website endpoint format:

`http://BUCKET-NAME.s3-website.REGION.amazonaws.com/`

The initial attempt resulted in a NoSuchKey error because the index document was stored under a folder prefix instead of the bucket root.

## Step 5: Explore S3 Versioning

Explored the bucket versioning feature and its impact on object deletion.

When versioning is enabled, deleting an object normally creates a delete marker rather than permanently removing all previous versions.

## Step 6: Delete the Bucket

The bucket could not be deleted while stored object versions remained.

Deleted the stored versions and objects, then successfully deleted the S3 bucket.

## Final Status

The S3 bucket creation, website hosting configuration, file upload, troubleshooting, versioning exploration, and bucket deletion were completed.

Successful public website hosting was not verified in this practical session.