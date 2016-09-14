/**
* Class ProgramParticipantListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramParticipantListView = Backbone.View.extend({

        tagName: 'ul',
        parameters: {
            'program': ''
        },
        events: {
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){ 

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$elmSpinner = this.$el;

            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function(){
            this.collection.getFirstPage( {data:{'program': this.parameters['program']}, reset:true} );
            return this;
        },

        /**
        * Render view comment by model
        * @param Object ParticipantProgramModel Model instance
        */
        addOne: function (ParticipantProgramModel) {
            
            var view = new app.ProgramParticipantItemView( {model: ParticipantProgramModel} );
            this.$el.append( view.render().el );
        },

        /**
        * Render all view comment of the collection
        */
        addAll: function () {

            this.$el.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( this.collection.state.currentPage >= this.collection.state.lastPage ){
                this.$elmSpinner = this.$el;
            }else{
                this.$elmSpinner = this.$el;
            }

            window.Misc.setSpinner( this.$elmSpinner );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            // complete process
            window.Misc.removeSpinner({
                'wrap': this.$elmSpinner,
                'direct': false
            });
        }
   });

})(jQuery, this, this.document);

// /**
// * Class ProgramParticipantListView of Backbone View
// * @author TuProyecto || Desarrollador : @xindykatalina
// * @link http://TuProyecto.com
// */

// //Global App Backbone
// app || (app = {});

// (function ($, window, document, undefined) {

//     app.ProgramParticipantListView = Backbone.View.extend({

//         tagName: 'ul',
//         events: {
//             'click .load-posts': 'onLoadMore'
//         },
//         parameters: {
//             program: ''
//         },

//         /**
//         * Constructor Method
//         */
//         initialize : function(opts){
//             _.bindAll(this, 'onLoadMore');

//             // Extend options parameters
//             if( _.isObject(opts.parameters) ){
//                 _.extend(this.parameters, opts.parameters);
//             }

//             //Init Attributes
//             this.$postsWrap = this.$('#participant-list-program');

//             this.$noResults = this.$('.no-results-filter');
//             this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');
//             this.pageOld = this.collection.state.currentPage;

//             this.dataFilter = {'program': this.parameters['program']};

//             // Events Listener
//             this.listenTo( this.collection, 'add', this.addOne );
//             this.listenTo( this.collection, 'reset', this.addAll );
//             this.listenTo( this.collection, 'request', this.loadSpinner);
//             this.listenTo( this.collection, 'sync', this.responseServer);
//             this.listenTo( this.collection, 'all', this.render);
//             this.on('getdata', this.getFirstData);

//             $( window ).on("scroll", this.onLoadMore);

//             this.trigger('getdata');
//         },

//         /*
//         * Render View Element
//         */
//         render: function(){
//             if( this.collection.length )
//                 this.$noResults.css('display', 'none');
//         },

//         /**
//         * Render view comment by model
//         * @param Object discussionParticipantModel Model instance
//         */
//         addOne: function (ParticipantProgramModel) {

//             var view = new app.ProgramParticipantItemView({
//                 model: ParticipantProgramModel
//             });

//             if( ParticipantProgramModel.isNew() ){
//                 this.$postsWrap.prepend( view.render().el );
//             }else{
//                 this.$postsWrap.append( view.render().el );
//             }
//         },

//         *
//         * Render all view participant of the collection
        
//         addAll: function () {
            
//             this.$postsWrap.html('');
//             this.collection.forEach( this.addOne, this );
//         },

//         /**
//         * Load spinner on the request
//         */
//         loadSpinner: function ( target, xhr, opts ) {

//             this.$noResults.css('display', 'none');

//             if( Backbone.Collection.prototype.isPrototypeOf(target) ){
//                 this.$spinnerPosts.appendTo( this.$postsWrap );
//             }else{
//                 this.$spinnerPosts.prependTo( this.$postsWrap );
//             }
//             window.Misc.setSpinner( this.$spinnerPosts );
//         },

//         /**
//         * response of the server
//         */
//         responseServer: function ( target, resp, opts ) {

//             if( !target.length )
//                 this.$noResults.fadeIn('fast');

//             window.Misc.removeSpinner({
//                 'wrap': this.$el,
//                 'direct': false,
//                 'callback': (function ($elSpinner) {
//                     return function () {
//                         $elSpinner.remove();
//                     };
//                 })(this.$spinnerPosts)
//             });
//         },

//         /**
//         * get reset data
//         *
//         */
//         getFirstData: function  () {
//             this.collection.getFirstPage( {reset:true, data: this.dataFilter} );
//         },

//         /**
//         * load more posts
//         */
//         onLoadMore: function (e) {

//             e.preventDefault();
//             var _this = this;

//             var scrollHeight = $(document).height();
//             var scrollPosition = $(window).height() + $(window).scrollTop();

//             if ((scrollHeight - scrollPosition) / scrollHeight <= 0.001) {

//                 // when scroll to bottom of the page
//                 if( this.collection.state.currentPage < this.collection.state.lastPage && this.pageOld == this.collection.state.currentPage ){
                    
//                     this.collection.getNextPage({
//                         data: this.dataFilter,
//                         wait: true,
//                         success: function (collection) {
//                             _this.pageOld = collection.state.currentPage;
//                         }
//                     });
//                 }
//             }
//         }
//    });

// })(jQuery, this, this.document);






